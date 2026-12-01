const PART_SIZE=256*1024;
export function databaseBucket(db) {
  async function head(key) {
    const row=await db.prepare('SELECT bytes,mime,etag FROM store_files WHERE key=?').bind(key).first();
    if(!row)return null;
    return {size:row.bytes,etag:row.etag,httpMetadata:{contentType:row.mime},writeHttpMetadata(headers){
      if(row.mime)headers.set('content-type',row.mime);
    }};
  }

  return {
    head,
    async get(key) {
      const file=await head(key);
      if(!file)return null;
      let position=0;
      const body=new ReadableStream({
        async pull(controller) {
          if(position*PART_SIZE>=file.size){controller.close();return;}
          try{
            const row=await db.prepare('SELECT p.data FROM store_file_parts p JOIN store_files f USING(key) WHERE p.key=? AND p.position=? AND f.etag=?')
              .bind(key,position++,file.etag).first();
            if(!row)throw Error('Fișierul a fost modificat în timpul descărcării.');
            controller.enqueue(new Uint8Array(row.data));
          }catch(error){controller.error(error);}
        }
      });
      return {...file,body};
    },
    async put(key,value,options={}) {
      const bytes=new Uint8Array(value);
      const etag=crypto.randomUUID();
      const writes=[
        db.prepare('DELETE FROM store_files WHERE key=?').bind(key),
        db.prepare('INSERT INTO store_files(key,bytes,mime,etag) VALUES(?,?,?,?)')
          .bind(key,bytes.byteLength,options.httpMetadata?.contentType||null,etag)
      ];
      for(let offset=0;offset<bytes.length;offset+=PART_SIZE){
        writes.push(db.prepare('INSERT INTO store_file_parts(key,position,data) VALUES(?,?,?)')
          .bind(key,offset/PART_SIZE,bytes.slice(offset,offset+PART_SIZE).buffer));
      }
      await db.batch(writes);
      return {etag,size:bytes.byteLength};
    },
    async delete(key) {
      await db.prepare('DELETE FROM store_files WHERE key=?').bind(key).run();
    }
  };
}
