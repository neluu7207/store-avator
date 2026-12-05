const encode=new TextEncoder();
const crcTable=Uint32Array.from({length:256},(_,index)=>{
  let crc=index;
  for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  return crc;
});
const packet=(size,fields)=>{
  const bytes=new Uint8Array(size), view=new DataView(bytes.buffer);
  for(const [offset,width,value] of fields){
    if(width===4)view.setUint32(offset,value,true);
    else view.setUint16(offset,value,true);
  }
  return bytes;
};
export async function* zipFiles(entries){
  let offset=0;
  const directory=[];
  for(const entry of entries){
    const name=encode.encode(entry.name), start=offset;
    yield packet(30,[[0,4,0x04034b50],[4,2,20],[6,2,0x808],[12,2,33],[26,2,name.length]]);
    yield name;
    let crc=0xffffffff, length=0;
    for await(const chunk of entry.body()){
      for(const byte of chunk)crc=(crc>>>8)^crcTable[(crc^byte)&255];
      length+=chunk.byteLength;
      yield chunk;
    }
    if(entry.size!==length)throw Error('Fișierul s-a schimbat în timpul descărcării.');
    crc=(crc^0xffffffff)>>>0;
    yield packet(16,[[0,4,0x08074b50],[4,4,crc],[8,4,length],[12,4,length]]);
    directory.push({name,start,crc,length});
    offset+=46+name.length+length;
  }
  const start=offset;
  for(const {name,start,crc,length} of directory){
    yield packet(46,[[0,4,0x02014b50],[4,2,20],[6,2,20],[8,2,0x808],[14,2,33],
      [16,4,crc],[20,4,length],[24,4,length],[28,2,name.length],[42,4,start]]);
    yield name;
    offset+=46+name.length;
  }
  yield packet(22,[[0,4,0x06054b50],[8,2,directory.length],[10,2,directory.length],[12,4,offset-start],[16,4,start]]);
}
