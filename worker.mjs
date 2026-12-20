import {updatedProducts,legacyProductCodes,updatedProductCodes} from './catalog-products.mjs';
import {zipFiles} from './zip.mjs';
import {databaseBucket} from './storage.mjs';
import {friendshipProducts} from './friendship.mjs';
const assets = {"/qr-reader.js":"text/javascript; charset=utf-8","/voucher-pdf.js":"text/javascript; charset=utf-8","/store-avator-qr.svg":"image/svg+xml","/admin-vouchers.js":"text/javascript; charset=utf-8","/voucher-print.css":"text/css; charset=utf-8","/admin-manual-order.js":"text/javascript; charset=utf-8","/admin-notifications.js":"text/javascript; charset=utf-8","/admin-number-register.js":"text/javascript; charset=utf-8","/admin-order-email.js":"text/javascript; charset=utf-8","/admin-order-workflow.js":"text/javascript; charset=utf-8","/admin-orders.js":"text/javascript; charset=utf-8","/admin-partners.js":"text/javascript; charset=utf-8","/admin-promotions.js":"text/javascript; charset=utf-8","/admin-requests.js":"text/javascript; charset=utf-8","/admin.css":"text/css; charset=utf-8","/administrare.html":"text/html; charset=utf-8","/assets/AVT-001.webp":"image/webp","/assets/AVT-024.webp":"image/webp","/assets/AVT-041.webp":"image/webp","/assets/IMP-0032.webp":"image/webp","/assets/PLS-0026.webp":"image/webp","/assets/SCR-0002.webp":"image/webp","/assets/shop/AVT-001.webp":"image/webp","/assets/shop/AVT-002.webp":"image/webp","/assets/shop/AVT-003.webp":"image/webp","/assets/shop/AVT-004.webp":"image/webp","/assets/shop/AVT-005.webp":"image/webp","/assets/shop/AVT-006.webp":"image/webp","/assets/shop/AVT-007.webp":"image/webp","/assets/shop/AVT-008.webp":"image/webp","/assets/shop/AVT-009.webp":"image/webp","/assets/shop/AVT-010.webp":"image/webp","/assets/shop/AVT-011.webp":"image/webp","/assets/shop/AVT-012.webp":"image/webp","/assets/shop/AVT-013.webp":"image/webp","/assets/shop/AVT-014.webp":"image/webp","/assets/shop/AVT-015.webp":"image/webp","/assets/shop/AVT-016.webp":"image/webp","/assets/shop/AVT-017.webp":"image/webp","/assets/shop/AVT-018.webp":"image/webp","/assets/shop/AVT-019.webp":"image/webp","/assets/shop/AVT-020.webp":"image/webp","/assets/shop/AVT-021.webp":"image/webp","/assets/shop/AVT-022.webp":"image/webp","/assets/shop/AVT-023.webp":"image/webp","/assets/shop/AVT-024.webp":"image/webp","/assets/shop/AVT-025.webp":"image/webp","/assets/shop/AVT-026.webp":"image/webp","/assets/shop/AVT-027.webp":"image/webp","/assets/shop/AVT-028.webp":"image/webp","/assets/shop/AVT-029.webp":"image/webp","/assets/shop/AVT-030.webp":"image/webp","/assets/shop/AVT-031.webp":"image/webp","/assets/shop/AVT-032.webp":"image/webp","/assets/shop/AVT-033.webp":"image/webp","/assets/shop/AVT-034.webp":"image/webp","/assets/shop/AVT-035.webp":"image/webp","/assets/shop/AVT-036.webp":"image/webp","/assets/shop/AVT-037.webp":"image/webp","/assets/shop/AVT-038.webp":"image/webp","/assets/shop/AVT-039.webp":"image/webp","/assets/shop/AVT-040.webp":"image/webp","/assets/shop/AVT-041.webp":"image/webp","/assets/shop/AVT-042.webp":"image/webp","/assets/shop/AVT-043.webp":"image/webp","/assets/shop/AVT-044.webp":"image/webp","/assets/shop/AVT-045.webp":"image/webp","/assets/shop/AVT-046.webp":"image/webp","/assets/shop/AVT-047.webp":"image/webp","/assets/shop/AVT-048.webp":"image/webp","/assets/shop/AVT-049.webp":"image/webp","/assets/shop/AVT-050.webp":"image/webp","/assets/shop/AVT-051.webp":"image/webp","/assets/shop/AVT-052.webp":"image/webp","/assets/shop/AVT-053.webp":"image/webp","/assets/shop/AVT-054.webp":"image/webp","/assets/shop/AVT-055.webp":"image/webp","/assets/shop/AVT-056.webp":"image/webp","/assets/shop/AVT-057.webp":"image/webp","/assets/shop/AVT-058.webp":"image/webp","/assets/shop/AVT-059.webp":"image/webp","/assets/shop/AVT-060.webp":"image/webp","/assets/shop/AVT-061.webp":"image/webp","/assets/shop/AVT-062.webp":"image/webp","/assets/shop/AVT-063.webp":"image/webp","/assets/shop/AVT-064.webp":"image/webp","/assets/shop/AVT-065.webp":"image/webp","/assets/shop/AVT-066.webp":"image/webp","/assets/shop/AVT-067.webp":"image/webp","/assets/shop/AVT-068.webp":"image/webp","/assets/shop/AVT-069.webp":"image/webp","/assets/shop/AVT-070.webp":"image/webp","/assets/shop/AVT-071.webp":"image/webp","/assets/shop/AVT-072.webp":"image/webp","/assets/shop/AVT-073.webp":"image/webp","/assets/shop/AVT-074.webp":"image/webp","/assets/shop/AVT-075.webp":"image/webp","/assets/shop/AVT-076.webp":"image/webp","/assets/shop/AVT-077.webp":"image/webp","/assets/shop/AVT-078.webp":"image/webp","/assets/shop/AVT-079.webp":"image/webp","/assets/shop/AVT-080.webp":"image/webp","/assets/shop/AVT-081.webp":"image/webp","/assets/shop/AVT-082.webp":"image/webp","/assets/shop/AVT-083.webp":"image/webp","/assets/shop/AVT-084.webp":"image/webp","/assets/shop/AVT-085.webp":"image/webp","/assets/shop/AVT-086.webp":"image/webp","/assets/shop/AVT-087.webp":"image/webp","/assets/shop/AVT-088.webp":"image/webp","/assets/shop/AVT-089.webp":"image/webp","/assets/shop/AVT-090.webp":"image/webp","/assets/shop/AVT-091.webp":"image/webp","/assets/shop/AVT-092.webp":"image/webp","/assets/shop/AVT-093.webp":"image/webp","/assets/shop/AVT-094.webp":"image/webp","/assets/shop/AVT-095.webp":"image/webp","/assets/shop/AVT-096.webp":"image/webp","/assets/shop/AVT-097.webp":"image/webp","/assets/shop/AVT-098.webp":"image/webp","/assets/shop/AVT-099.webp":"image/webp","/assets/shop/AVT-100.webp":"image/webp","/assets/shop/AVT-101.webp":"image/webp","/assets/shop/AVT-102.webp":"image/webp","/assets/shop/AVT-103.webp":"image/webp","/assets/shop/AVT-104.webp":"image/webp","/assets/shop/AVT-105.webp":"image/webp","/assets/shop/AVT-106.webp":"image/webp","/assets/shop/AVT-107.webp":"image/webp","/assets/shop/AVT-108.webp":"image/webp","/assets/shop/AVT-109.webp":"image/webp","/assets/shop/AVT-110.webp":"image/webp","/assets/shop/AVT-111.webp":"image/webp","/assets/shop/AVT-112.webp":"image/webp","/assets/shop/AVT-113.webp":"image/webp","/assets/shop/AVT-114.webp":"image/webp","/assets/shop/AVT-115.webp":"image/webp","/assets/shop/AVT-116.webp":"image/webp","/assets/shop/AVT-117.webp":"image/webp","/assets/shop/AVT-118.webp":"image/webp","/assets/shop/AVT-119.webp":"image/webp","/assets/shop/AVT-120.webp":"image/webp","/assets/shop/AVT-121.webp":"image/webp","/assets/shop/AVT-122.webp":"image/webp","/assets/shop/AVT-123.webp":"image/webp","/assets/shop/AVT-124.webp":"image/webp","/assets/shop/AVT-125.webp":"image/webp","/assets/shop/AVT-126.webp":"image/webp","/assets/shop/AVT-127.webp":"image/webp","/assets/shop/AVT-128.webp":"image/webp","/assets/shop/AVT-129.webp":"image/webp","/assets/shop/AVT-130.webp":"image/webp","/assets/shop/AVT-131.webp":"image/webp","/assets/shop/AVT-132.webp":"image/webp","/assets/shop/AVT-133.webp":"image/webp","/assets/shop/AVT-134.webp":"image/webp","/assets/shop/AVT-135.webp":"image/webp","/assets/shop/AVT-136.webp":"image/webp","/assets/shop/AVT-137.webp":"image/webp","/assets/shop/AVT-138.webp":"image/webp","/assets/shop/AVT-139.webp":"image/webp","/assets/shop/AVT-140.webp":"image/webp","/assets/shop/AVT-141.webp":"image/webp","/assets/shop/AVT-142.webp":"image/webp","/assets/shop/AVT-143.webp":"image/webp","/assets/shop/AVT-144.webp":"image/webp","/assets/shop/AVT-145.webp":"image/webp","/assets/shop/AVT-146.webp":"image/webp","/assets/shop/AVT-147.webp":"image/webp","/assets/shop/AVT-148.webp":"image/webp","/assets/shop/AVT-149.webp":"image/webp","/assets/shop/AVT-150.webp":"image/webp","/assets/shop/AVT-151.webp":"image/webp","/assets/shop/AVT-152.webp":"image/webp","/assets/shop/AVT-154.webp":"image/webp","/assets/shop/AVT-156.webp":"image/webp","/assets/shop/AVT-157.webp":"image/webp","/assets/shop/AVT-158.webp":"image/webp","/assets/shop/AVT-159.webp":"image/webp","/assets/shop/AVT-160.webp":"image/webp","/assets/shop/AVT-161.webp":"image/webp","/assets/shop/AVT-162.webp":"image/webp","/assets/shop/AVT-163.webp":"image/webp","/assets/shop/AVT-164.webp":"image/webp","/assets/shop/AVT-165.webp":"image/webp","/assets/shop/AVT-166.webp":"image/webp","/assets/shop/AVT-167.webp":"image/webp","/assets/shop/AVT-168.webp":"image/webp","/assets/shop/AVT-169.webp":"image/webp","/assets/shop/AVT-170.webp":"image/webp","/assets/shop/AVT-171.webp":"image/webp","/assets/shop/AVT-172.webp":"image/webp","/assets/shop/AVT-173.webp":"image/webp","/assets/shop/AVT-174.webp":"image/webp","/assets/shop/AVT-175.webp":"image/webp","/assets/shop/AVT-176.webp":"image/webp","/assets/shop/AVT-177.webp":"image/webp","/assets/shop/AVT-178.webp":"image/webp","/assets/shop/AVT-179.webp":"image/webp","/assets/shop/AVT-180.webp":"image/webp","/assets/shop/AVT-181.webp":"image/webp","/assets/shop/AVT-182.webp":"image/webp","/assets/shop/AVT-183.webp":"image/webp","/assets/shop/AVT-184.webp":"image/webp","/assets/shop/AVT-185.webp":"image/webp","/assets/shop/AVT-186.webp":"image/webp","/assets/shop/AVT-187.webp":"image/webp","/assets/shop/AVT-188.webp":"image/webp","/assets/shop/AVT-189.webp":"image/webp","/assets/shop/AVT-190.webp":"image/webp","/assets/shop/AVT-191.webp":"image/webp","/assets/shop/AVT-192.webp":"image/webp","/assets/shop/AVT-193.webp":"image/webp","/assets/shop/AVT-194.webp":"image/webp","/assets/shop/AVT-198.webp":"image/webp","/assets/shop/AVT-199.webp":"image/webp","/assets/shop/AVT-201.webp":"image/webp","/assets/shop/AVT-202.webp":"image/webp","/assets/shop/AVT-203.webp":"image/webp","/assets/shop/AVT-204.webp":"image/webp","/assets/shop/AVT-205.webp":"image/webp","/assets/shop/AVT-208.webp":"image/webp","/assets/shop/AVT-209.webp":"image/webp","/assets/shop/AVT-210.webp":"image/webp","/assets/shop/AVT-211.webp":"image/webp","/assets/shop/AVT-212.webp":"image/webp","/assets/shop/AVT-213.webp":"image/webp","/assets/shop/AVT-214.webp":"image/webp","/assets/shop/AVT-215.webp":"image/webp","/assets/shop/AVT-216.webp":"image/webp","/assets/shop/AVT-217.webp":"image/webp","/assets/shop/AVT-218.webp":"image/webp","/assets/shop/AVT-219.webp":"image/webp","/assets/shop/AVT-220.webp":"image/webp","/assets/shop/AVT-221.webp":"image/webp","/assets/shop/AVT-222.webp":"image/webp","/assets/shop/AVT-223.webp":"image/webp","/assets/shop/AVT-224.webp":"image/webp","/assets/shop/AVT-225.webp":"image/webp","/assets/shop/AVT-226.webp":"image/webp","/assets/shop/AVT-227.webp":"image/webp","/assets/shop/AVT-228.webp":"image/webp","/assets/shop/AVT-229.webp":"image/webp","/assets/shop/AVT-230.webp":"image/webp","/assets/shop/AVT-231.webp":"image/webp","/assets/shop/AVT-232.webp":"image/webp","/assets/shop/AVT-233.webp":"image/webp","/assets/shop/AVT-234.webp":"image/webp","/assets/shop/AVT-235.webp":"image/webp","/assets/shop/AVT-236.webp":"image/webp","/assets/shop/AVT-237.webp":"image/webp","/assets/shop/AVT-238.webp":"image/webp","/assets/shop/AVT-239.webp":"image/webp","/assets/shop/AVT-240.webp":"image/webp","/assets/shop/AVT-241.webp":"image/webp","/assets/shop/AVT-242.webp":"image/webp","/assets/shop/AVT-243.webp":"image/webp","/assets/shop/AVT-244.webp":"image/webp","/assets/shop/AVT-245.webp":"image/webp","/assets/shop/AVT-246.webp":"image/webp","/assets/shop/AVT-247.webp":"image/webp","/assets/shop/AVT-248.webp":"image/webp","/assets/shop/AVT-249.webp":"image/webp","/assets/shop/AVT-250.webp":"image/webp","/assets/shop/AVT-251.webp":"image/webp","/assets/shop/AVT-252.webp":"image/webp","/assets/shop/AVT-253.webp":"image/webp","/assets/shop/AVT-254.webp":"image/webp","/assets/shop/AVT-255.webp":"image/webp","/assets/shop/AVT-256.webp":"image/webp","/assets/shop/AVT-257.webp":"image/webp","/assets/shop/AVT-258.webp":"image/webp","/assets/shop/AVT-259.webp":"image/webp","/assets/shop/AVT-260.webp":"image/webp","/assets/shop/AVT-261.webp":"image/webp","/assets/shop/AVT-262.webp":"image/webp","/assets/shop/AVT-263.webp":"image/webp","/assets/shop/AVT-264.webp":"image/webp","/assets/shop/AVT-265.webp":"image/webp","/assets/shop/AVT-266.webp":"image/webp","/assets/shop/AVT-267.webp":"image/webp","/assets/shop/AVT-268.webp":"image/webp","/assets/shop/AVT-269.webp":"image/webp","/assets/shop/AVT-270.webp":"image/webp","/assets/shop/AVT-271.webp":"image/webp","/assets/shop/AVT-272.webp":"image/webp","/assets/shop/AVT-273.webp":"image/webp","/assets/shop/AVT-274.webp":"image/webp","/assets/shop/AVT-275.webp":"image/webp","/assets/shop/AVT-276.webp":"image/webp","/assets/shop/AVT-277.webp":"image/webp","/assets/shop/AVT-278.webp":"image/webp","/assets/shop/AVT-279.webp":"image/webp","/assets/shop/AVT-280.webp":"image/webp","/assets/shop/AVT-281.webp":"image/webp","/assets/shop/AVT-282.webp":"image/webp","/assets/shop/AVT-283.webp":"image/webp","/assets/shop/AVT-284.webp":"image/webp","/assets/shop/AVT-285.webp":"image/webp","/assets/shop/AVT-286.webp":"image/webp","/assets/shop/AVT-287.webp":"image/webp","/assets/shop/emblema.webp":"image/webp","/assets/shop/print/AVT-001.webp":"image/webp","/assets/shop/print/AVT-002.webp":"image/webp","/assets/shop/print/AVT-003.webp":"image/webp","/assets/shop/print/AVT-004.webp":"image/webp","/assets/shop/print/AVT-005.webp":"image/webp","/assets/shop/print/AVT-006.webp":"image/webp","/assets/shop/print/AVT-007.webp":"image/webp","/assets/shop/print/AVT-033.webp":"image/webp","/assets/shop/print/AVT-034.webp":"image/webp","/assets/shop/print/AVT-035.webp":"image/webp","/assets/shop/print/AVT-036.webp":"image/webp","/assets/shop/print/AVT-037.webp":"image/webp","/assets/shop/print/AVT-038.webp":"image/webp","/assets/shop/print/AVT-039.webp":"image/webp","/assets/shop/print/AVT-040.webp":"image/webp","/assets/shop/print/AVT-041.webp":"image/webp","/assets/shop/print/AVT-042.webp":"image/webp","/assets/shop/print/AVT-043.webp":"image/webp","/assets/shop/print/AVT-044.webp":"image/webp","/assets/shop/print/AVT-045.webp":"image/webp","/assets/shop/print/AVT-046.webp":"image/webp","/assets/shop/print/AVT-047.webp":"image/webp","/assets/shop/print/AVT-048.webp":"image/webp","/assets/shop/print/AVT-049.webp":"image/webp","/assets/shop/print/AVT-050.webp":"image/webp","/assets/shop/print/AVT-051.webp":"image/webp","/assets/shop/print/AVT-052.webp":"image/webp","/assets/shop/print/AVT-053.webp":"image/webp","/assets/shop/print/AVT-054.webp":"image/webp","/assets/shop/print/AVT-055.webp":"image/webp","/assets/shop/print/AVT-056.webp":"image/webp","/assets/shop/print/AVT-057.webp":"image/webp","/assets/shop/print/AVT-058.webp":"image/webp","/assets/shop/print/AVT-059.webp":"image/webp","/assets/shop/print/AVT-060.webp":"image/webp","/assets/shop/print/AVT-061.webp":"image/webp","/assets/shop/print/AVT-062.webp":"image/webp","/assets/shop/print/AVT-063.webp":"image/webp","/assets/shop/print/AVT-064.webp":"image/webp","/assets/shop/print/AVT-065.webp":"image/webp","/assets/shop/print/AVT-066.webp":"image/webp","/assets/shop/print/AVT-067.webp":"image/webp","/assets/shop/print/AVT-068.webp":"image/webp","/assets/shop/print/AVT-069.webp":"image/webp","/assets/shop/print/AVT-070.webp":"image/webp","/assets/shop/print/AVT-071.webp":"image/webp","/assets/shop/print/AVT-072.webp":"image/webp","/assets/shop/print/AVT-073.webp":"image/webp","/assets/shop/print/AVT-074.webp":"image/webp","/assets/shop/print/AVT-075.webp":"image/webp","/assets/shop/print/AVT-076.webp":"image/webp","/assets/shop/print/AVT-077.webp":"image/webp","/assets/shop/print/AVT-078.webp":"image/webp","/assets/shop/print/AVT-106.webp":"image/webp","/assets/shop/print/AVT-107.webp":"image/webp","/assets/shop/print/AVT-108.webp":"image/webp","/assets/shop/print/AVT-109.webp":"image/webp","/assets/shop/print/AVT-110.webp":"image/webp","/assets/shop/print/AVT-111.webp":"image/webp","/assets/shop/print/AVT-112.webp":"image/webp","/assets/shop/print/AVT-113.webp":"image/webp","/assets/shop/print/AVT-114.webp":"image/webp","/assets/shop/print/AVT-115.webp":"image/webp","/assets/shop/print/AVT-116.webp":"image/webp","/assets/shop/print/AVT-117.webp":"image/webp","/assets/shop/print/AVT-118.webp":"image/webp","/assets/shop/print/AVT-119.webp":"image/webp","/assets/shop/print/AVT-120.webp":"image/webp","/assets/shop/print/AVT-121.webp":"image/webp","/assets/shop/print/AVT-122.webp":"image/webp","/assets/shop/print/AVT-123.webp":"image/webp","/assets/shop/print/AVT-124.webp":"image/webp","/assets/shop/print/AVT-125.webp":"image/webp","/assets/shop/print/AVT-126.webp":"image/webp","/assets/shop/print/AVT-127.webp":"image/webp","/assets/shop/print/AVT-128.webp":"image/webp","/assets/shop/print/AVT-129.webp":"image/webp","/assets/shop/print/AVT-130.webp":"image/webp","/assets/shop/print/AVT-131.webp":"image/webp","/assets/shop/print/AVT-132.webp":"image/webp","/assets/shop/print/AVT-133.webp":"image/webp","/assets/shop/print/AVT-134.webp":"image/webp","/assets/shop/print/AVT-135.webp":"image/webp","/assets/shop/print/AVT-136.webp":"image/webp","/assets/shop/print/AVT-137.webp":"image/webp","/assets/shop/print/AVT-138.webp":"image/webp","/assets/shop/print/AVT-139.webp":"image/webp","/assets/shop/print/AVT-140.webp":"image/webp","/assets/shop/print/AVT-141.webp":"image/webp","/assets/shop/print/AVT-142.webp":"image/webp","/assets/shop/print/AVT-143.webp":"image/webp","/assets/shop/print/AVT-144.webp":"image/webp","/assets/shop/print/AVT-145.webp":"image/webp","/assets/shop/print/AVT-146.webp":"image/webp","/assets/shop/print/AVT-147.webp":"image/webp","/assets/shop/print/AVT-148.webp":"image/webp","/assets/shop/print/AVT-149.webp":"image/webp","/assets/shop/print/AVT-208.webp":"image/webp","/assets/shop/print/AVT-209.webp":"image/webp","/assets/shop/print/AVT-210.webp":"image/webp","/assets/shop/print/AVT-211.webp":"image/webp","/assets/shop/print/AVT-212.webp":"image/webp","/assets/shop/print/AVT-213.webp":"image/webp","/assets/shop/print/AVT-214.webp":"image/webp","/assets/shop/print/AVT-215.webp":"image/webp","/assets/shop/print/AVT-216.webp":"image/webp","/assets/shop/print/AVT-217.webp":"image/webp","/assets/shop/print/AVT-218.webp":"image/webp","/assets/shop/print/AVT-219.webp":"image/webp","/assets/shop/print/AVT-220.webp":"image/webp","/assets/shop/print/AVT-221.webp":"image/webp","/assets/shop/print/AVT-222.webp":"image/webp","/assets/shop/print/AVT-223.webp":"image/webp","/assets/shop/print/AVT-224.webp":"image/webp","/assets/shop/print/AVT-225.webp":"image/webp","/assets/shop/print/AVT-226.webp":"image/webp","/assets/shop/print/AVT-227.webp":"image/webp","/assets/shop/print/AVT-228.webp":"image/webp","/assets/shop/print/AVT-229.webp":"image/webp","/assets/shop/print/AVT-230.webp":"image/webp","/assets/shop/print/AVT-231.webp":"image/webp","/assets/shop/print/AVT-232.webp":"image/webp","/assets/shop/print/AVT-233.webp":"image/webp","/assets/shop/print/AVT-234.webp":"image/webp","/assets/shop/print/AVT-235.webp":"image/webp","/assets/shop/print/AVT-236.webp":"image/webp","/assets/shop/print/AVT-237.webp":"image/webp","/assets/shop/print/AVT-238.webp":"image/webp","/assets/shop/print/AVT-239.webp":"image/webp","/assets/shop/print/AVT-240.webp":"image/webp","/assets/shop/print/AVT-241.webp":"image/webp","/assets/shop/print/AVT-242.webp":"image/webp","/assets/shop/print/AVT-243.webp":"image/webp","/assets/shop/print/AVT-244.webp":"image/webp","/assets/shop/print/AVT-245.webp":"image/webp","/assets/shop/print/AVT-246.webp":"image/webp","/assets/shop/print/AVT-247.webp":"image/webp","/assets/shop/print/AVT-248.webp":"image/webp","/assets/shop/print/AVT-249.webp":"image/webp","/assets/shop/print/AVT-250.webp":"image/webp","/assets/shop/print/AVT-251.webp":"image/webp","/assets/shop/print/AVT-252.webp":"image/webp","/assets/shop/print/AVT-253.webp":"image/webp","/assets/shop/print/AVT-254.webp":"image/webp","/assets/shop/print/AVT-255.webp":"image/webp","/assets/shop/print/AVT-256.webp":"image/webp","/assets/shop/print/AVT-257.webp":"image/webp","/assets/shop/print/AVT-258.webp":"image/webp","/assets/shop/print/AVT-259.webp":"image/webp","/assets/shop/print/AVT-260.webp":"image/webp","/assets/shop/print/AVT-261.webp":"image/webp","/assets/shop/print/AVT-262.webp":"image/webp","/assets/shop/print/AVT-263.webp":"image/webp","/assets/shop/print/AVT-264.webp":"image/webp","/assets/shop/print/AVT-265.webp":"image/webp","/assets/shop/print/AVT-266.webp":"image/webp","/assets/shop/print/AVT-267.webp":"image/webp","/assets/shop/print/AVT-268.webp":"image/webp","/assets/shop/print/AVT-269.webp":"image/webp","/assets/shop/print/AVT-270.webp":"image/webp","/assets/shop/print/AVT-271.webp":"image/webp","/assets/shop/print/AVT-272.webp":"image/webp","/assets/shop/print/AVT-273.webp":"image/webp","/assets/shop/print/AVT-274.webp":"image/webp","/assets/shop/print/AVT-275.webp":"image/webp","/assets/shop/print/AVT-276.webp":"image/webp","/assets/shop/print/AVT-277.webp":"image/webp","/assets/shop/print/AVT-278.webp":"image/webp","/assets/shop/print/AVT-279.webp":"image/webp","/assets/shop/print/AVT-280.webp":"image/webp","/assets/shop/print/AVT-281.webp":"image/webp","/assets/shop/print/AVT-282.webp":"image/webp","/assets/shop/print/AVT-283.webp":"image/webp","/assets/shop/print/AVT-284.webp":"image/webp","/assets/shop/print/AVT-285.webp":"image/webp","/assets/shop/print/AVT-286.webp":"image/webp","/assets/shop/print/AVT-287.webp":"image/webp","/assets/shop/print/texture-baptism.webp":"image/webp","/assets/shop/print/texture-christmas.webp":"image/webp","/assets/shop/print/texture-church.webp":"image/webp","/assets/shop/print/texture-halloween.webp":"image/webp","/assets/shop/print/texture-lilac.webp":"image/webp","/assets/shop/print/texture-party.webp":"image/webp","/assets/shop/print/texture-paschal.webp":"image/webp","/assets/shop/print/texture-wedding.webp":"image/webp","/comanda.html":"text/html; charset=utf-8","/confidentialitate.html":"text/html; charset=utf-8","/contact.css":"text/css; charset=utf-8","/contact.html":"text/html; charset=utf-8","/contact.js":"text/javascript; charset=utf-8","/customer-order.js":"text/javascript; charset=utf-8","/digital-request.js":"text/javascript; charset=utf-8","/evenimente.html":"text/html; charset=utf-8","/fiscal-admin.js":"text/javascript; charset=utf-8","/fiscal-export.js":"text/javascript; charset=utf-8","/index.html":"text/html; charset=utf-8","/legal.js":"text/javascript; charset=utf-8","/livrare-retur.html":"text/html; charset=utf-8","/magazin.css":"text/css; charset=utf-8","/magazin.html":"text/html; charset=utf-8","/magazin.js":"text/javascript; charset=utf-8","/order-print.js":"text/javascript; charset=utf-8","/photo-opening.mjs":"text/javascript; charset=utf-8","/order-template-art.js":"text/javascript; charset=utf-8","/order-templates.json":"application/json","/partner-contract.js":"text/javascript; charset=utf-8","/partner-portal.js":"text/javascript; charset=utf-8","/partner-termination.js":"text/javascript; charset=utf-8","/portfolio.css":"text/css; charset=utf-8","/portfolio.js":"text/javascript; charset=utf-8","/portofoliu.html":"text/html; charset=utf-8","/produse.html":"text/html; charset=utf-8","/promotor.html":"text/html; charset=utf-8","/shop-catalog.json":"application/json","/shop-price.js":"text/javascript; charset=utf-8","/site.js":"text/javascript; charset=utf-8","/solicitare.html":"text/html; charset=utf-8","/style.css":"text/css; charset=utf-8","/termeni.html":"text/html; charset=utf-8","/vendor/pdf-lib-LICENSE.md":"text/markdown; charset=utf-8","/vendor/pdf-lib.min.js":"text/javascript; charset=utf-8"};
const catalog = [{"key":"AVT-001","code":"MODEL A4 - 01","title":"Poveste de dragoste"},{"key":"AVT-002","code":"MODEL A4 - 02","title":"Amintiri de familie"},{"key":"AVT-003","code":"MODEL A4 - 03","title":"Cele mai frumoase clipe"},{"key":"AVT-004","code":"MODEL A4 - 04","title":"Momente speciale"},{"key":"AVT-005","code":"MODEL A4 - 05","title":"Cu dragoste"},{"key":"AVT-006","code":"MODEL A4 - 06","title":"Cu cei dragi"},{"key":"AVT-007","code":"MODEL A4 - 07","title":"Amintiri minimaliste"},{"key":"AVT-008","code":"MODEL A4 - 08","title":"Clipa noastră"},{"key":"AVT-009","code":"MODEL A4 - 09","title":"Romantic cu trandafiri"},{"key":"AVT-010","code":"MODEL A4 - 10","title":"Dragostea noastră"},{"key":"AVT-011","code":"MODEL A4 - 11","title":"Floral cu crini"},{"key":"AVT-012","code":"MODEL A4 - 12","title":"Aniversare festivă"},{"key":"AVT-013","code":"MODEL A4 - 13","title":"Inimă și trandafiri"},{"key":"AVT-014","code":"MODEL A4 - 14","title":"Călătorii și povești"},{"key":"AVT-015","code":"MODEL A4 - 15","title":"Aniversare regală"},{"key":"AVT-016","code":"MODEL A4 - 16","title":"Dragoste regală"},{"key":"AVT-017","code":"MODEL A4 - 17","title":"Eleganță romantică"},{"key":"AVT-018","code":"MODEL A4 - 18","title":"Jurnal de călătorie"},{"key":"AVT-019","code":"MODEL A4 - 19","title":"Iubirea devine amintire"},{"key":"AVT-020","code":"MODEL A4 - 20","title":"Amintiri în inimă"},{"key":"AVT-021","code":"MODEL A4 - 21","title":"Viața e o călătorie"},{"key":"AVT-022","code":"MODEL A4 - 22","title":"Un nou început"},{"key":"AVT-023","code":"MODEL FOTO - 01","title":"Iubire și trandafiri"},{"key":"AVT-024","code":"MODEL FOTO - 02","title":"Amintiri cu flori roz"},{"key":"AVT-025","code":"MODEL FOTO - 03","title":"Inimă și satin"},{"key":"AVT-026","code":"MODEL FOTO - 04","title":"Aniversare auriu-negru"},{"key":"AVT-027","code":"MODEL FOTO - 05","title":"Lavandă și iubire"},{"key":"AVT-028","code":"MODEL FOTO - 06","title":"Călătorii vintage"},{"key":"AVT-029","code":"MODEL FOTO - 07","title":"Clipa noastră"},{"key":"AVT-030","code":"AVT-030","title":"Fotografie simplă 15 × 10 cm"},{"key":"AVT-031","code":"AVT-031","title":"Fotografie simplă A4"},{"key":"AVT-032","code":"AVT-032","title":"Fotografii tip buletin – set de 6"},{"key":"AVT-033","code":"AVT-033","title":"Portret individual"},{"key":"AVT-034","code":"AVT-034","title":"Fotografii de copii"},{"key":"AVT-035","code":"AVT-035","title":"Poze pentru CV"},{"key":"AVT-036","code":"AVT-036","title":"Fotografii pentru legitimații"},{"key":"AVT-037","code":"AVT-037","title":"Fotografii de grup"},{"key":"AVT-038","code":"AVT-038","title":"Fotografii alb-negru"},{"key":"AVT-039","code":"AVT-039","title":"Poze de vacanță"},{"key":"AVT-040","code":"AVT-040","title":"Fotografii pentru album"},{"key":"AVT-041","code":"AVT-041","title":"Personalizare tricou"},{"key":"AVT-042","code":"AVT-042","title":"Personalizare sacoșă"},{"key":"SCR-0001","code":"SCR-001","title":"Scrisoare A4 - model 01"},{"key":"SCR-0002","code":"SCR-002","title":"Scrisoare A4 - model 02"},{"key":"SCR-0003","code":"SCR-003","title":"Scrisoare A4 - model 03"},{"key":"SCR-0004","code":"SCR-004","title":"Scrisoare A4 - model 04"},{"key":"SCR-0005","code":"SCR-005","title":"Scrisoare A4 - model 05"},{"key":"SCR-0006","code":"SCR-006","title":"Scrisoare A4 - model 06"},{"key":"SCR-0007","code":"SCR-007","title":"Scrisoare A4 - model 07"},{"key":"SCR-0008","code":"SCR-008","title":"Scrisoare A4 - model 08"},{"key":"SCR-0009","code":"SCR-009","title":"Scrisoare A4 - model 09"},{"key":"SCR-0010","code":"SCR-010","title":"Scrisoare A4 - model 10"},{"key":"SCR-0011","code":"SCR-011","title":"Scrisoare A4 - model 11"},{"key":"SCR-0012","code":"SCR-012","title":"Scrisoare A4 - model 12"},{"key":"SCR-0013","code":"SCR-013","title":"Scrisoare A4 - model 13"},{"key":"SCR-0014","code":"SCR-014","title":"Scrisoare A4 - model 14"},{"key":"SCR-0015","code":"SCR-015","title":"Scrisoare A4 - model 15"},{"key":"SCR-0016","code":"SCR-016","title":"Scrisoare A4 - model 16"},{"key":"SCR-0017","code":"SCR-017","title":"Scrisoare A4 - model 17"},{"key":"SCR-0018","code":"SCR-018","title":"Scrisoare A4 - model 18"},{"key":"SCR-0019","code":"SCR-019","title":"Scrisoare A4 - model 19"},{"key":"SCR-0020","code":"SCR-020","title":"Scrisoare A4 - model 20"},{"key":"SCR-0021","code":"SCR-021","title":"Scrisoare A4 - model 21"},{"key":"SCR-0022","code":"SCR-022","title":"Scrisoare A4 - model 22"},{"key":"SCR-0023","code":"SCR-023","title":"Scrisoare A4 - model 23"},{"key":"SCR-0024","code":"SCR-024","title":"Scrisoare A4 - model 24"},{"key":"PLS-0025","code":"PLS-001","title":"Plic cu sigiliu – Lalea"},{"key":"PLS-0026","code":"PLS-002","title":"Plic cu sigiliu – Trandafir"},{"key":"PLS-0027","code":"PLS-003","title":"Plic cu sigiliu – Trei inimioare"},{"key":"PLS-0028","code":"PLS-004","title":"Plic cu sigiliu – Floare cu cinci petale"},{"key":"PLS-0029","code":"PLS-005","title":"Plic cu sigiliu – Ramură cu flori"},{"key":"PLS-0030","code":"PLS-006","title":"Plic cu sigiliu – Ramură decorativă"},{"key":"IMP-0031","code":"IMP-001","title":"Împachetare clasică"},{"key":"IMP-0032","code":"IMP-002","title":"Împachetare premium"},{"key":"AVT-201","code":"AVT-201","title":"Creare logo"},{"key":"AVT-202","code":"AVT-202","title":"Creare antet pentru instituții"},{"key":"AVT-203","code":"AVT-203","title":"Editare fotografie"},{"key":"AVT-204","code":"AVT-204","title":"Dezvoltare aplicații, software și pagini HTML"},{"key":"AVT-205","code":"AVT-205","title":"Consultanță IT"}];

const CONTACT_ITEM = 'Mesaj de contact';
const STATES = new Set(['new', 'in_review', 'scheduled', 'closed']);
const ID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const error = (message, status) => json({ error: message }, status);

const qrCookieName='__Host-avator-qr';
const qrDevice=req=>req.headers.get('cookie')?.split(/;\s*/).find(v=>v.startsWith(qrCookieName+'='))?.slice(qrCookieName.length+1)||'';
async function qrMac(secret,msg){
  const enc=new TextEncoder();
  const signing=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign('HMAC',signing,enc.encode(msg)))));
}
function qrEqual(a,b){
  if(a.length!==b.length)return false;
  let diff=0;
  for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);
  return diff===0;
}
async function qrAccess(req,env){
  const secret=env.AVATOR_ADMIN_KEY;
  if(!secret||req.method!=='POST'||req.headers.get('origin')!==new URL(req.url).origin)return error('Acces refuzat.',403);
  const data=await parse(req,1024);
  const cookie=(value,ttl)=>{
    const res=json({ok:true});
    res.headers.set('Set-Cookie',qrCookieName+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+ttl);
    return res;
  };
  if(data?.action==='forget')return cookie('',0);
  if(!/^[a-f0-9]{64}$/.test(data?.digest||''))return error('Cod invalid.',400);
  if(data.action==='pair'){
    if(!qrEqual(req.headers.get('x-avator-admin-key')||'',secret))return error('Verifică utilizatorul și parola.',401);
    const id=crypto.randomUUID()+'.'+(Date.now()+7776000000);
    return cookie(id+'.'+await qrMac(secret,'device:'+id+':'+data.digest),7776000);
  }
  const device=qrDevice(req),[uuid,end,mac]=device.split('.');
  if(!ID.test(uuid)||!(Number(end)>Date.now())||!qrEqual(mac||'',await qrMac(secret,'device:'+uuid+'.'+end+':'+data.digest)))
    return error('Cod nerecunoscut sau browser neautorizat. Activează accesul QR cu parola.',401);
  const until=Math.min(Number(end),Date.now()+28800000);
  return json({token:'qr1.'+until+'.'+await qrMac(secret,'session:'+device+':'+until)});
}
async function allowed(request, env) {
  const secret = env.AVATOR_ADMIN_KEY;
  const submitted = request.headers.get('x-avator-admin-key');
  if (!secret || !submitted || submitted.length > 200) return false;
  if(submitted.startsWith('qr1.')&&submitted!==secret){
    const [,until]=submitted.split('.'),device=qrDevice(request);
    return !!device&&Number(until)>Date.now()&&qrEqual(submitted,'qr1.'+until+'.'+await qrMac(secret,'session:'+device+':'+until));
  }
  const encoder = new TextEncoder();
  const hash = async value => new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
  const [a, b] = await Promise.all([hash(submitted), hash(secret)]);
  return a.reduce((difference, value, i) => difference | (value ^ b[i]), 0) === 0;
}

async function parse(request, limit=16000) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let length = 0;
  let body = '';
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(body + decoder.decode()); } catch { return null; }
}

const field = value => typeof value === 'string' ? value.trim() : '';

const orderStages=['new','confirmed','in_progress','ready','delivered','cancelled'];
const paymentStages=['unpaid','proof_received','partial','paid'];
const workflowStageSQL="COALESCE(o.workflow_stage,CASE WHEN r.state='in_review' THEN 'in_progress' WHEN r.state='scheduled' THEN 'confirmed' ELSE 'new' END)";
const paymentStageSQL="COALESCE(o.payment_stage,CASE WHEN EXISTS(SELECT 1 FROM shop_order_files f WHERE f.order_id=o.id AND f.kind='proof') THEN 'proof_received' ELSE 'unpaid' END)";

async function requests(request, env, catalog) {
  const { pathname, origin, searchParams } = new URL(request.url);
  const admin = pathname === '/api/admin/solicitari';
  if (!admin && !['/api/solicitari', '/api/contact'].includes(pathname)) return error('Pagină indisponibilă.', 404);
  if (request.headers.has('origin') && request.headers.get('origin') !== origin) {
    return error('Sursă nepermisă.', 403);
  }
  if (admin && !await allowed(request, env)) return error('Acces de administrator necesar.', 401);
  if (admin && request.method === 'GET') {
    const rawOffset = Number(searchParams.get('offset') || 0);
    if (!Number.isSafeInteger(rawOffset) || rawOffset < 0 || rawOffset > 100000) {
      return error('Pagină de solicitări invalidă.', 400);
    }
    const view = searchParams.get('view');
    const selected = searchParams.get('id');
    if (selected && !ID.test(selected)) return error('Identificator invalid.',400);
    const active='o.archived_at IS NULL AND o.purged_at IS NULL';
    const filter = selected ? 'WHERE r.id=? AND o.purged_at IS NULL ' : view === 'archive'
      ? 'WHERE o.archived_at IS NOT NULL AND o.purged_at IS NULL '
      : view === 'shop' ? "WHERE r.item_key LIKE 'Comandă AVT-C-%' AND "+active+' '
      : view === 'contact' ? "WHERE r.item_key = 'Mesaj de contact' " : 'WHERE '+active+' ';
    const stage=searchParams.get('stage')||'', payment=searchParams.get('payment')||'';
    if((stage&&!orderStages.includes(stage))||(payment&&!paymentStages.includes(payment)))return error('Filtre invalide.',400);
    const filters=['r.id NOT IN (SELECT id FROM launch_excluded_requests)'], args=selected?[selected]:[];
    if(!selected&&(stage||payment)){
      filters.push("o.status='received'");
      if(stage){filters.push(workflowStageSQL+'=?');args.push(stage);}
      if(payment){filters.push(paymentStageSQL+'=?');args.push(payment);}
    }
    const { results } = await env.DB.prepare(
      'SELECT r.*,o.order_series,o.order_number,o.note_series,o.note_number,o.archived_at,o.purge_started_at, CASE WHEN o.id IS NOT NULL THEN '+workflowStageSQL+' END AS workflow_stage, CASE WHEN o.id IS NOT NULL THEN '+paymentStageSQL+' END AS payment_stage,o.due_date FROM avator_requests r LEFT JOIN shop_orders o ON o.id=r.id ' + filter + (filters.length?'AND '+filters.join(' AND ')+' ':'') + 'ORDER BY r.created_at DESC, r.id DESC LIMIT 51 OFFSET ?'
    ).bind(...args,selected?0:rawOffset).all();
    const rows = results.slice(0, 50).map(row => {
      const item = catalog.find(entry => entry.key === row.item_key);
      return { ...row, item: item ? item.code + ' · ' + item.title : row.order_number ? 'Comandă '+orderReference(row) : row.item_key };
    });
    return json({ rows, more: results.length === 51 });
  }
  if (request.method !== (admin ? 'PATCH' : 'POST')) return error('Metodă nepermisă.', 405);

  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return error('Formatul solicitării este invalid.', 415);
  }
  const body = await parse(request);
  if (!body || typeof body !== 'object') return error('Datele solicitării sunt invalide.', 400);
  const id = field(body.id);
  if (!ID.test(id)) return error('Identificator invalid.', 400);

  if (admin) {
    const state = field(body.state);
    const appointment = field(body.appointment);
    if (!STATES.has(state) || (state === 'scheduled' && !appointment) ||
        (appointment && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(appointment))) {
      return error('Verifică starea și data programării.', 400);
    }
    const result = await env.DB.prepare(
      'UPDATE avator_requests SET state = ?, appointment = ? WHERE id = ?'
    ).bind(state, appointment, id).run();
    return result.meta.changes ? json({ ok: true }) : error('Solicitarea nu mai este disponibilă.', 404);
  }

  const isContact = pathname === '/api/contact';
  const itemKey = isContact ? CONTACT_ITEM : field(body.item);
  const item = catalog.find(entry => entry.key === itemKey);
  const name = field(body.name);
  const contact = field(body.contact);
  const details = field(body.details);
  const appointment = item && ['AVT-204', 'AVT-205'].includes(item.code);
  const quantity = appointment || isContact ? 1 : Number(body.quantity);
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const phone = /^[+\d ().-]{7,25}$/.test(contact) && contact.replace(/\D/g, '').length >= 7;
  if (isContact && (details.length < 5 || !email)) {
    return error('Introdu un e-mail valid și un mesaj de cel puțin 5 caractere.', 400);
  }
  if ((!item && !isContact) || name.length < 2 || name.length > 100 || contact.length > 150 || (!email && !phone) ||
      details.length > 2000 || (appointment && !details) || !Number.isInteger(quantity) || quantity < 1 || quantity > 500) {
    return error('Verifică serviciul, datele de contact și detaliile solicitării.', 400);
  }
  const createdAt = new Date().toISOString();
  await env.DB.prepare(
    'INSERT INTO avator_requests (id, item_key, kind, name, contact, quantity, details, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING'
  ).bind(id, itemKey, appointment ? 'appointment' : 'order', name, contact, quantity, details, createdAt).run();
  return json({ id, reference: 'AVR-' + id.slice(0, 8).toUpperCase() }, 201);
}

async function portfolio(request, env) {
  const { pathname, origin } = new URL(request.url);
  const admin = pathname === '/api/admin/portofoliu';
  if (request.headers.has('origin') && request.headers.get('origin') !== origin) {
    return error('Sursă nepermisă.', 403);
  }
  if (admin && !await allowed(request, env)) return error('Acces de administrator necesar.', 401);

  if (request.method === 'GET') {
    const { results } = await env.DB.prepare(admin
      ? 'SELECT * FROM portfolio_posts ORDER BY updated_at DESC, id DESC'
      : 'SELECT id, title, body, image, photos, updated_at FROM portfolio_posts WHERE published = 1 ORDER BY updated_at DESC, id DESC'
    ).all();
    return json({ posts: results.map(row=>({...row,photos:JSON.parse(row.photos)})) });
  }

  if (admin && request.method==='DELETE') {
    const data=await parse(request);
    if (!ID.test(data?.id||'')) return error('Articol invalid.',400);
    const result=await env.DB.prepare('DELETE FROM portfolio_posts WHERE id=?').bind(data.id).run();
    return result.meta.changes?json({ok:true}):error('Articolul nu mai există.',404);
  }

  if (!admin || request.method !== 'PUT') return error('Metodă nepermisă.', 405);
  const data = await parse(request);
  const id = field(data?.id);
  const title = field(data?.title);
  const body = field(data?.body);
  const image = field(data?.image);
  if (!ID.test(id) || title.length < 2 || title.length > 120 || body.length < 5 ||
      body.length > 3500 || typeof data?.published !== 'boolean') {
    return error('Verifică titlul, textul și starea articolului.', 400);
  }
  if (image && (image.length > 600 || !/^https:\/\/[^\s]+$/i.test(image))) {
    return error('Introdu un link HTTPS către imagine.', 400);
  }
  const previous=data.photos===undefined
    ? await env.DB.prepare('SELECT photos FROM portfolio_posts WHERE id=?').bind(id).first() : null;
  const photos=data.photos??JSON.parse(previous?.photos||'[]');
  if (!Array.isArray(photos) || photos.length>8 || new Set(photos).size!==photos.length ||
      photos.some(value=>typeof value!=='string'||!/^\/media\/portofoliu\/[a-f0-9]{64}$/.test(value))) {
    return error('Poți salva cel mult 8 fotografii pentru un articol.',400);
  }
  const checks=await Promise.all(photos.map(path=>env.BUCKET.head('portfolio-images/'+path.split('/').at(-1))));
  if (checks.some(object=>!object))return error('O fotografie nu mai este disponibilă.',400);
  const updatedAt = new Date().toISOString();
  await env.DB.prepare(
    'INSERT INTO portfolio_posts (id,title,body,image,published,updated_at,photos) VALUES (?,?,?,?,?,?,?) ' +
    'ON CONFLICT(id) DO UPDATE SET title=excluded.title, body=excluded.body, image=excluded.image, published=excluded.published, updated_at=excluded.updated_at, photos=excluded.photos'
  ).bind(id,title,body,image,Number(data.published),updatedAt,JSON.stringify(photos)).run();
  return json({ id });
}

async function storefrontProducts(env, includeArchived=false) {
  const {results} = await env.DB.prepare('SELECT code, value FROM shop_products ORDER BY code').all();
  const products = new Map([...shopCatalog,...friendshipProducts].filter(item=>!legacyProductCodes.has(item.code)).concat(updatedProducts).map(item => [item.code,item]));
  for (const row of results) if(!legacyProductCodes.has(row.code)) products.set(row.code,JSON.parse(row.value));
  return [...products.values()].filter(item=>includeArchived||!item.archived);
}

async function productsEndpoint(request, env) {
  const {pathname,origin} = new URL(request.url);
  const admin = pathname === '/api/admin/produse';
  if (request.headers.has('origin') && request.headers.get('origin') !== origin) return error('Sursă nepermisă.',403);
  if (admin && !await allowed(request,env)) return error('Acces de administrator necesar.',401);
  if (request.method === 'GET') return json(await storefrontProducts(env,admin));
  if (admin && request.method==='PATCH') {
    const data=await parse(request);
    const code=shopCode(data?.code);
    if(typeof data?.archived!=='boolean')return error('Alege starea produsului.',400);
    if(/^AVT-19[4-7]$/.test(code))return error('Tariful de împachetare este folosit la finalizarea comenzii.',400);
    const item=(await storefrontProducts(env,true)).find(item=>item.code===code);
    if(!item)return error('Produsul nu există.',404);
    await env.DB.prepare(
      "INSERT INTO shop_products(code,value) VALUES (?,?) ON CONFLICT(code) DO UPDATE SET value=json_set(value,'$.archived',json(?))"
    ).bind(code,JSON.stringify({...item,archived:data.archived}),JSON.stringify(data.archived)).run();
    return json({item:{...item,archived:data.archived}});
  }
  if (!admin || request.method !== 'PUT') return error('Metodă nepermisă.',405);
  const data = await parse(request);
  const code = field(data?.code).toUpperCase();
  const title = field(data?.title);
  const category = field(data?.category);
  const collection = field(data?.collection);
  const image = field(data?.image);
  const detail = field(data?.detail);
  const price = data?.price;
  if (!/^(?:AVT-\d{3,6}|AV[NR]-\d{3})$/.test(code) || !title || title.length > 120 || !category || category.length > 80 ||
      collection.length > 80 || detail.length > 500 || image.length > 600 ||
      (image && !/^(?:https:\/\/[^\s]+|assets\/shop\/[\w.-]+\.webp|\/media\/produse\/[a-f0-9]{64})$/i.test(image)) ||
      (price !== null && (!Number.isInteger(price) || price < 0 || price > 100000000))) {
    return error('Verifică codul, titlul, categoria, prețul și linkul imaginii.',400);
  }
  if (image.startsWith('/media/produse/') && !await env.BUCKET.head('product-images/'+image.split('/').at(-1))) {
    return error('Imaginea încărcată nu este disponibilă.',400);
  }
  const products = await storefrontProducts(env,true);
  const current = products.find(item => item.code === code);
  const base = updatedProducts.find(item => item.code === code) || shopCatalog.find(item => item.code === code) || friendshipProducts.find(item => item.code === code);
  if (data.create && (code === 'AVT-200' || current || products.some(item => item.discount?.code === code))) return error('Codul este deja folosit.',409);
  if (!data.create && !current) return error('Produsul nu există.',404);
  if (base?.price !== undefined && (/^AVT-19[4-7]$/.test(code) || code === 'AVT-206' || code === 'AVT-207') && price === null) {
    return error('Serviciul trebuie să aibă un preț numeric.',400);
  }
  if (current && /^AVT-(18[89]|19[0-7])$/.test(code) && category !== current.category) {
    return error('Categoria acestui produs este folosită la împachetarea din comandă.',400);
  }
  if (current?.discount && (price === null || price < current.discount.cents)) return error('Prețul trebuie să acopere tariful de volum existent.',400);
  const type = current ? (current.collage ? 'collage' : current.digital ? 'digital' : 'physical') : field(data.type);
  if (!base && !['physical','digital','collage'].includes(type)) return error('Alege tipul produsului.',400);
  const previous = current || {};
  const homePlacement = data.homePlacement === undefined ? previous.homePlacement || '' : field(data.homePlacement);
  const positionInput = data.homePosition === undefined ? previous.homePosition : data.homePosition;
  const homePosition = positionInput == null || positionInput === '' ? null : Number(positionInput);
  if (!['','catalog','premium','collections-showcase','gifts-showcase'].includes(homePlacement) ||
      (homePosition !== null && (!Number.isInteger(homePosition) || homePosition < 1 || homePosition > 999))) {
    return error('Alege o secțiune validă și o poziție între 1 și 999.',400);
  }
  if (homePlacement && homePlacement !== 'catalog' && !image) return error('Adaugă o imagine pentru afișarea pe pagina de start.',400);
  const tariff = current && price === current.price ? current.tariff : price === null
    ? 'Preț la cerere'
    : new Intl.NumberFormat('ro-RO',{maximumFractionDigits:2}).format(price/100)+' lei'+(current?.tariff?.match(/\s\/\s.+$/)?.[0] || '');
  const item = {...previous,code,title,category,collection,image,detail,price,tariff,homePlacement,homePosition,
    collage:base ? base.collage : type === 'collage',
    digital:base ? base.digital : type === 'digital',
    appointment:base?.appointment || false};
  const query = 'INSERT INTO shop_products(code,value) VALUES (?,?)';
  if (data.create) {
    const result = await env.DB.prepare(query+' ON CONFLICT(code) DO NOTHING').bind(code,JSON.stringify(item)).run();
    if (!result.meta.changes) return error('Codul este deja folosit.',409);
  } else {
    await env.DB.prepare(query+' ON CONFLICT(code) DO UPDATE SET value=json_set(excluded.value,\'$.archived\',json(COALESCE(json_extract(shop_products.value,\'$.archived\'),0)))').bind(code,JSON.stringify(item)).run();
  }
  return json({item});
}

async function catalogImage(request, env, portfolioAsset) {
  const {pathname,origin} = new URL(request.url);
  const adminPath=portfolioAsset?'/api/admin/portofoliu/imagine':'/api/admin/produse/imagine';
  const mediaPath=portfolioAsset?'/media/portofoliu/':'/media/produse/';
  const prefix=portfolioAsset?'portfolio-images/':'product-images/';
  const admin=pathname===adminPath || (portfolioAsset && pathname.startsWith(adminPath+'/'));
  if (admin && request.headers.has('origin') && request.headers.get('origin') !== origin) return error('Sursă nepermisă.',403);
  if (admin && !await allowed(request,env)) return error('Acces de administrator necesar.',401);
  if (pathname===adminPath) {
    if (request.method!=='POST') return error('Metodă nepermisă.',405);
    const reader = request.body?.getReader();
    if (!reader) return error('Alege o imagine.',400);
    const chunks = [];
    let length = 0;
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 8*1024*1024) {
        await reader.cancel();
        return error('Imaginea depășește 8 MB.',413);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk,offset);
      offset += chunk.byteLength;
    }
    const type = shopSignature(bytes,'photo');
    if (!type) return error('Folosește o imagine JPG, PNG sau WebP.',415);
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    const id = Array.from(hash, byte=>byte.toString(16).padStart(2,'0')).join('');
    await env.BUCKET.put(prefix+id, bytes, {httpMetadata:{contentType:type}});
    return json({image:mediaPath+id},201);
  }
  if (!['GET','HEAD'].includes(request.method)) return error('Metodă nepermisă.',405);
  const id = pathname.split('/').at(-1);
  if (!/^[a-f0-9]{64}$/.test(id)) return error('Imagine indisponibilă.',404);
  if (pathname!==mediaPath+id && !(portfolioAsset && pathname===adminPath+'/'+id)) return error('Imagine indisponibilă.',404);
  if (portfolioAsset && !admin) {
    const post=await env.DB.prepare(
      "SELECT 1 FROM portfolio_posts p WHERE published=1 AND EXISTS (SELECT 1 FROM json_each(p.photos) WHERE value=?) LIMIT 1"
    ).bind(mediaPath+id).first();
    if (!post) return error('Imagine indisponibilă.',404);
  }
  const key=prefix+id;
  const object = request.method === 'HEAD' ? await env.BUCKET.head(key) : await env.BUCKET.get(key);
  if (!object) return error('Imagine indisponibilă.',404);
  return new Response(request.method === 'HEAD' ? null : object.body,{
    headers:{'content-type':object.httpMetadata.contentType,'cache-control':portfolioAsset?'no-store':'public, max-age=31536000, immutable',
      'x-content-type-options':'nosniff'}
  });
}

const fiscalKinds = ['invoice','receipt'];
const fiscalDate = /^\d{4}-\d{2}-\d{2}$/;
const fiscalSeries = /^[A-Z0-9][A-Z0-9-]{0,15}$/;
const fiscalImage = /^[a-f0-9]{64}$/;
const freeInvoiceSQL="SELECT MIN(r.number) AS available FROM fiscal_test_invoice_numbers r WHERE r.series=? AND NOT EXISTS (SELECT 1 FROM fiscal_documents occupied WHERE occupied.kind='invoice' AND occupied.series=r.series AND occupied.number=r.number)";
const defaultFiscalProfile = {country:'RO',invoiceSeries:'AVT',invoiceNext:1,invoiceTestMode:false,receiptSeries:'CHI',receiptNext:1};
const fiscalProfileFields = {
  name:150,cif:20,registration:40,address:180,city:80,county:60,postcode:12,
  country:2,iban:40,bank:80,email:150,phone:30,logo:64,stamp:64,signature:64,cashier:100
};
const fiscalBuyerFields = {name:150,cif:20,registration:40,address:180,city:80,county:60,postcode:12,country:2};
const fiscalFields = (data, spec) => Object.fromEntries(Object.entries(spec).map(([field,max])=>[field,shopText(data?.[field],max)]));

async function getFiscalProfile(env) {
  const row = await env.DB.prepare('SELECT value FROM fiscal_profile WHERE id=1').first();
  return {...defaultFiscalProfile,...(row ? JSON.parse(row.value) : {})};
}

function documentTotals(lines) {
  const buckets=new Map();
  for (const line of lines) {
    buckets.set(line.rate,(buckets.get(line.rate)||0)+Math.round(line.quantity*line.price));
  }
  let net=0, vat=0;
  for (const [rate,amount] of buckets) { net+=amount;vat+=Math.round(amount*rate/100); }
  return {net,vat,gross:net+vat};
}

function readFiscalLines(input){
  return Array.isArray(input)?input.map(line=>({
    title:shopText(line?.title,180),quantity:line?.quantity,price:line?.price,rate:line?.rate,
    unit:shopText(line?.unit,12)||'buc',code:shopCode(line?.code)
  })):[];
}

const validFiscalLines=lines=>lines.length>0&&lines.length<=32&&lines.every(line=>
  line.title&&Number.isFinite(line.quantity)&&line.quantity>0&&line.quantity<=100000&&
  Number.isInteger(line.price)&&Math.abs(line.price)<=100000000&&Number.isFinite(line.rate)&&line.rate>=0&&line.rate<=100);

function fiscalDiscountLines(lines,code,target,products=[]){
  const rates=new Map();
  for(const line of lines){
    const net=Math.round(line.quantity*line.price);
    const group=rates.get(line.rate)||{net:0,eligible:0};
    group.net+=net;
    if(net>0&&(!products.length||products.includes(line.code)))group.eligible+=net;
    rates.set(line.rate,group);
  }
  const groups=[...rates].map(([rate,{net,eligible}])=>{
    const limit=Math.max(0,Math.min(net,eligible));
    const gross=amount=>amount+Math.round(amount*rate/100);
    const saved=discount=>gross(net)-gross(net-discount);
    return {rate,limit,saved,capacity:saved(limit)};
  }).filter(group=>group.capacity>0);
  const maximum=groups.reduce((sum,group)=>sum+group.capacity,0);
  if(!maximum||!target)return [];
  let remaining=Math.min(maximum,target), capacity=maximum;
  return groups.flatMap(group=>{
    const share=Math.round(remaining*group.capacity/capacity);
    let low=0, high=group.limit;
    while(low<high){
      const middle=Math.ceil((low+high)/2);
      if(group.saved(middle)<=share)low=middle;
      else high=middle-1;
    }
    remaining-=group.saved(low);
    capacity-=group.capacity;
    return low?[{title:'Reducere · '+code,unit:'serviciu',quantity:1,price:-low,rate:group.rate}]:[];
  });
}

function fiscalOrderValue(value,order,isDraft){
  const code=shopCode(order?.discountCode);
  if(!code||value.discount)return value;
  const lines=value.lines||[];
  const last=lines.at(-1);
  const hasLine=last?.title==='Reducere'&&last.quantity===1&&last.price===-order.discount;
  return {...value,lines:hasLine?[...lines.slice(0,-1),{...last,title:'Reducere · '+code}]:lines,
    discount:{code,amount:order.discount||0,lineCount:isDraft&&hasLine?1:0,manual:false}};
}

async function quoteFiscalDiscount(env,lines,rawCode,rawEmail,order){
  const code=shopCode(order?order.discountCode:rawCode);
  if(!code)return {lines,discount:null};
  let target=order?.discount||0, products=[], promotion={}, email='';
  if(!order){
    email=shopText(rawEmail,150).toLowerCase();
    if(email&&!emailAddress.test(email))throw Error('E-mailul clientului este invalid.');
    promotion=await resolvePromotion(env,await shopSettings(env),code,email);
    products=promotion.productCodes||[];
    if(!promotion.percent&&!promotion.amountCents)throw Error('Codul de reducere nu este disponibil.');
    const eligible=products.length?lines.filter(line=>products.includes(line.code)&&line.price>0):lines;
    const base=documentTotals(eligible).gross;
    target=promotion.amountCents?Math.min(base,promotion.amountCents):Math.round(base*promotion.percent/100);
    if(target<=0)throw Error('Factura trebuie să includă poziții eligibile cu valoare pozitivă.');
  }
  const allowances=fiscalDiscountLines(lines,code,target,products);
  const priced=[...lines,...allowances];
  const amount=documentTotals(lines).gross-documentTotals(priced).gross;
  if(order&&amount!==target)throw Error('Pozițiile facturii trebuie să permită aceeași reducere ca în comandă.');
  if(!order&&!amount)throw Error('Reducerea calculată este sub valoarea minimă pentru pozițiile facturii.');
  return {lines:priced,discount:{code,amount,lineCount:allowances.length,manual:!order,email,
    gift:!!promotion.gift,managed:!!promotion.managed,percent:promotion.percent||0,revision:promotion.revision||0}};
}

const nextNoteSQL=`SELECT COALESCE(
  (SELECT MIN(r.number) FROM available_note_numbers r WHERE r.series=n.note_series
    AND NOT EXISTS(SELECT 1 FROM shop_orders WHERE note_series=r.series AND note_number=r.number)
    AND NOT EXISTS(SELECT 1 FROM avator_order_notes WHERE series=r.series AND number=r.number)),
  MAX(n.note_next,COALESCE((SELECT MAX(note_number)+1 FROM shop_orders WHERE note_series=n.note_series),1),
    COALESCE((SELECT MAX(number)+1 FROM avator_order_notes WHERE series=n.note_series),1))
) AS next FROM order_numbering n WHERE n.id=1`;

async function adminOrderNotes(request,env,id,params) {
  const method=request.method;
  if(method==='GET'&&!id){
    const from=params.get('from')||'0001-01-01', to=params.get('to')||'9999-12-31';
    const offset=Number(params.get('offset')||0);
    if(!fiscalDate.test(from)||!fiscalDate.test(to)||from>to||
       !Number.isSafeInteger(offset)||offset<0)return error('Verifică perioada și pagina.',400);
    const {results}=await env.DB.prepare(
      `SELECT * FROM (
        SELECT id,date,series,number,issued_at,value,revision,0 AS legacy,
          NULL AS promoter_code,NULL AS promoter_name,NULL AS commission,NULL AS commission_state,NULL AS buyer_name
        FROM avator_order_notes
        UNION ALL
        SELECT o.id,substr(o.note_issued_at,1,10),o.note_series,o.note_number,o.note_issued_at,
          NULL,NULL,CASE WHEN o.purged_at IS NULL THEN 1 ELSE 2 END,
          c.code,p.name,c.commission,c.state,json_extract(o.data,'$.contact.name')
        FROM shop_orders o
        LEFT JOIN partner_commissions c ON c.order_id=o.id AND COALESCE(json_extract(o.data,'$.demo'),0)=0
        LEFT JOIN shop_partners p ON p.code=c.code
        WHERE o.note_number IS NOT NULL AND o.id NOT IN (SELECT id FROM launch_excluded_requests)
      ) WHERE date BETWEEN ? AND ? ORDER BY date DESC,issued_at DESC,id LIMIT 51 OFFSET ?`
    ).bind(from,to,offset).all();
    return json({rows:results.slice(0,50).map(row=>({...row,value:JSON.parse(row.value)})),more:results.length>50});
  }
  if(!SHOP_ID.test(id||''))return error('Notă indisponibilă.',404);
  if(method==='DELETE'){
    const data=await parse(request);
    if(data?.confirm!=='DELETE-NOTE'||typeof data.shop!=='boolean'||typeof data.series!=='string'||
       !Number.isSafeInteger(data.number)||typeof data.issuedAt!=='string')return error('Confirmare invalidă.',400);
    const sql=data.shop
      ? `UPDATE shop_orders SET note_number=NULL,note_series=NULL,note_issued_at=NULL,note_deleted=1
         WHERE id=? AND note_series=? AND note_number=? AND note_issued_at=?
         AND id NOT IN (SELECT id FROM launch_excluded_requests)`
      : 'DELETE FROM avator_order_notes WHERE id=? AND series=? AND number=? AND issued_at=?';
    const result=await env.DB.prepare(sql).bind(id,data.series,data.number,data.issuedAt).run();
    return result.meta.changes?json({ok:true}):error('Nota nu mai este disponibilă. Reîncarcă istoricul.',409);
  }
  const table='avator_order_notes';
  if(method==='GET'){
    const row=await env.DB.prepare('SELECT * FROM '+table+' WHERE id=?').bind(id).first();
    if(row)return json({...row,value:JSON.parse(row.value)});
    const order=await env.DB.prepare("SELECT * FROM shop_orders WHERE id=? AND note_number IS NOT NULL AND purged_at IS NULL AND id NOT IN (SELECT id FROM launch_excluded_requests)").bind(id).first();
    return order?json({legacy:1,id,date:order.note_issued_at.slice(0,10),order:{...order,data:JSON.parse(order.data),
      reference:orderReference(order),noteReference:numberedReference(order.note_series,order.note_number),profile:await getFiscalProfile(env)}}):error('Nota nu mai este disponibilă.',404);
  }
  const input=await parse(request,40000);
  const revision=input?.revision;
  if(!Number.isSafeInteger(revision)||revision<0)return error('Versiune invalidă.',400);
  const profile=await getFiscalProfile(env);
  if(method==='PUT'){
    const date=input.date;
    const buyer=fiscalFields(input.buyer,fiscalBuyerFields);
    buyer.country=buyer.country.toUpperCase()||'RO';
    const lines=readFiscalLines(input.lines);
    if(!fiscalDate.test(date||'')||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||
      !buyer.name||!validFiscalLines(lines)||!(/^[A-Z]{2}$/.test(buyer.country))||documentTotals(lines).gross<0){
      return error('Verifică data, clientul și pozițiile notei.',400);
    }
    let priced;
    try{priced=await quoteFiscalDiscount(env,lines,input.discountCode,input.discountEmail,null);}
    catch(cause){return error(cause.message,400);}
    const amount=documentTotals(priced.lines).gross;
    const value=JSON.stringify({buyer,...priced,amount,notes:shopText(input.notes,500),profile});
    const result=revision===0
      ? await env.DB.prepare('INSERT INTO avator_order_notes(id,date,value) VALUES(?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,date,value).run()
      : await env.DB.prepare('UPDATE avator_order_notes SET date=?,value=?,revision=revision+1,preview_revision=NULL WHERE id=? AND revision=? AND issued_at IS NULL').bind(date,value,id,revision).run();
    return result.meta.changes?json({id,revision:revision+1,amount,discount:priced.discount}):error('Ciorna a fost modificată sau emisă. Reîncarcă istoricul.',409);
  }
  if(method!=='POST')return error('Metodă nepermisă.',405);
  if(input.action==='preview'){
    const row=await env.DB.prepare('UPDATE avator_order_notes SET preview_revision=revision WHERE id=? AND revision=? AND issued_at IS NULL RETURNING *').bind(id,revision).first();
    return row?json({...row,value:JSON.parse(row.value)}):error('Ciorna s-a schimbat. Salvează și reia previzualizarea.',409);
  }
  if(input.action==='issue'){
    const draft=await env.DB.prepare('SELECT value FROM avator_order_notes WHERE id=? AND revision=? AND preview_revision=revision AND issued_at IS NULL').bind(id,revision).first();
    if(!draft)return error('Previzualizează versiunea curentă înainte de emitere.',409);
    const value=JSON.parse(draft.value);
    let guard={sql:'',params:[]};
    if(value.discount){
      const {code,email,lineCount}=value.discount;
      try{
        const {discount}=await quoteFiscalDiscount(env,value.lines.slice(0,-lineCount),code,email,null);
        if(JSON.stringify(discount)!==JSON.stringify(value.discount))throw Error('Reducere modificată');
        guard=await promotionGuard(discount);
      }catch{
        return error('Codul de reducere s-a modificat. Verifică și previzualizează din nou nota.',409);
      }
    }
    const now=new Date().toISOString();
    const row=await env.DB.prepare(`UPDATE avator_order_notes SET
      series=(SELECT note_series FROM order_numbering WHERE id=1),
      number=(${nextNoteSQL}),issued_at=?
      WHERE id=? AND revision=? AND preview_revision=revision AND issued_at IS NULL`+guard.sql+' RETURNING *').bind(now,id,revision,...guard.params).first();
    return row?json({...row,value:JSON.parse(row.value)}):error('Previzualizează versiunea curentă înainte de emitere.',409);
  }
  return error('Acțiune necunoscută.',400);
}

async function fiscalDocuments(request,env) {
  const {pathname,origin,searchParams} = new URL(request.url);
  if (request.headers.has('origin') && request.headers.get('origin') !== origin) return error('Sursă nepermisă.',403);
  if (!await allowed(request,env)) return error('Acces de administrator necesar.',401);
  const [route,id] = pathname.split('/').slice(4);
  const method=request.method;
  if(route==='note')return adminOrderNotes(request,env,id,searchParams);
  if(route==='reducere'&&method==='POST'){
    const data=await parse(request);
    const lines=readFiscalLines(data?.lines);
    if(!validFiscalLines(lines))return error('Completează pozițiile facturii înainte de verificarea codului.',400);
    try{return json(await quoteFiscalDiscount(env,lines,data.code,data.email,null));}
    catch(cause){return error(cause.message,400);}
  }
  if (route==='imagine') return fiscalBrandImage(request,env,id);
  if (route==='comenzi' && method==='GET' && !id) {
    const query=shopText(searchParams.get('q'),100).toLowerCase();
    const offset=Number(searchParams.get('offset')||0);
    if (!Number.isSafeInteger(offset) || offset<0 || offset>100000) return error('Pagină de comenzi invalidă.',400);
    const {results}=await env.DB.prepare(
      "SELECT id, total, created_at, json_extract(data,'$.contact.name') AS name, "+
      "json_extract(data,'$.demo') AS demo,order_series,order_number FROM shop_orders WHERE status='received' AND purged_at IS NULL AND id NOT IN (SELECT id FROM launch_excluded_requests) "+
      "AND (instr(lower('AVT-C-'||substr(id,1,8)),?)>0 OR instr(lower(order_series||'-'||printf('%04d',order_number)),?)>0 OR instr(lower(coalesce(json_extract(data,'$.contact.name'),'')),?)>0) "+
      "ORDER BY created_at DESC,id DESC LIMIT 26 OFFSET ?"
    ).bind(query,query,query,offset).all();
    return json({orders:results.slice(0,25).map(row=>({...row,reference:orderReference(row)})),more:results.length>25});
  }
  if (route==='comanda' && method==='GET' && SHOP_ID.test(id||'')) {
    const row=await env.DB.prepare("SELECT id,data,total,created_at,order_series,order_number,note_series,note_number FROM shop_orders WHERE id=? AND status='received' AND purged_at IS NULL").bind(id).first();
    if (!row) return error('Comanda nu este disponibilă.',404);
    const invoice=await env.DB.prepare("SELECT series,number,date,value FROM fiscal_documents WHERE order_id=? AND kind='invoice' AND status='issued'").bind(id).first();
    return json({...row,reference:orderReference(row),noteReference:numberedReference(row.note_series,row.note_number),data:JSON.parse(row.data),profile:await getFiscalProfile(env),
      invoice:invoice ? {series:invoice.series,number:invoice.number,date:invoice.date,amount:JSON.parse(invoice.value).amount} : null});
  }
  if (route==='profil') {
    if (method==='GET') return json(await getFiscalProfile(env));
    if (method!=='PUT') return error('Metodă nepermisă.',405);
    const data=await parse(request);
    if (!data) return error('Datele firmei sunt invalide.',400);
    const profile=fiscalFields(data,fiscalProfileFields);
    profile.country=profile.country.toUpperCase();
    const previous=await getFiscalProfile(env);
    profile.invoiceTestMode=data.invoiceTestMode===true;
    profile.invoiceTestCleanup=Boolean(previous.invoiceTestCleanup);
    for (const kind of fiscalKinds) {
      const series=shopText(data[kind+'Series'],16).toUpperCase();
      const next=data[kind+'Next'];
      if (!fiscalSeries.test(series) || !Number.isInteger(next) || next<1 || next>99999999) {
        return error('Verifică seriile și numerele de pornire.',400);
      }
      profile[kind+'Series']=series;
      profile[kind+'Next']=next;
    }
    for (const field of ['logo','stamp','signature']) {
      if (profile[field] && (!fiscalImage.test(profile[field]) || !await env.BUCKET.head('fiscal-brand/'+profile[field]))) {
        return error('Imaginea salvată nu este disponibilă.',400);
      }
    }
    const positions=['left','center','right'];
    for(const field of ['stamp','signature']){
      const style=data[field+'Style'];
      if(style!==undefined){
        if(!style||typeof style.enabled!=='boolean'||!positions.includes(style.position)||
            !Number.isInteger(style.width)||style.width<40||style.width>150)return error('Verifică opțiunile de poziționare pe factură.',400);
        profile[field+'Style']={enabled:style.enabled,position:style.position,width:style.width};
      }
    }
    await env.DB.prepare('INSERT INTO fiscal_profile(id,value) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET value=json_set(excluded.value,\'$.invoiceTestCleanup\',COALESCE(json_extract(fiscal_profile.value,\'$.invoiceTestCleanup\'),0))')
      .bind(JSON.stringify(profile)).run();
    return json(await getFiscalProfile(env));
  }
  if (route==='stergere-test' && method==='DELETE') {
    const data=await parse(request);
    if(!SHOP_ID.test(data?.id||'') || data.confirm!=='CONFIRM-FACTURA-DE-TEST' ||
       !Number.isSafeInteger(data.number)||data.number<1||typeof data.series!=='string')return error('Confirmare invalidă.',400);
    const eligible="kind='invoice' AND status='void' AND id=? AND series=? AND number=?";
    const args=[data.id,data.series,data.number];
    const [,result]=await env.DB.batch([
      env.DB.prepare("INSERT OR IGNORE INTO fiscal_test_invoice_numbers SELECT series,number FROM fiscal_documents WHERE "+eligible).bind(...args),
      env.DB.prepare("DELETE FROM fiscal_documents WHERE "+eligible).bind(...args)
    ]);
    return result.meta.changes ? json({ok:true}) : error('Factura anulată nu mai este disponibilă. Reîncarcă registrul.',409);
  }
  if (route==='curatare-test' && method==='DELETE') {
    const data=await parse(request);
    if(data?.confirm!=='TOATE-SUNT-DE-TEST') return error('Confirmare invalidă.',400);
    const unprocessed="NOT EXISTS (SELECT 1 FROM fiscal_profile WHERE id=1 AND json_extract(value,'$.invoiceTestCleanup')=1)";
    const enabled="EXISTS (SELECT 1 FROM fiscal_profile WHERE id=1 AND json_extract(value,'$.invoiceTestMode')=1)";
    const where="kind='invoice' AND created_at<'2026-12-12 11:07:47' AND "+unprocessed+" AND "+enabled;
    const [,result,flag]=await env.DB.batch([
      env.DB.prepare("INSERT OR IGNORE INTO fiscal_test_invoice_numbers SELECT series,number FROM fiscal_documents WHERE series IS NOT NULL AND number IS NOT NULL AND "+where),
      env.DB.prepare("DELETE FROM fiscal_documents WHERE "+where),
      env.DB.prepare("UPDATE fiscal_profile SET value=json_set(value,'$.invoiceTestCleanup',json('true')) WHERE id=1 AND "+unprocessed+" AND json_extract(value,'$.invoiceTestMode')=1")
    ]);
    return flag.meta.changes ? json({deleted:result.meta.changes}) : error('Curățarea inițială este disponibilă o singură dată în modul de simulare.',409);
  }
  if (route) return error('Pagină indisponibilă.',404);
  if (method==='GET') {
    const kind=searchParams.get('kind'), from=searchParams.get('from')||'0001-01-01', to=searchParams.get('to')||'9999-12-31';
    if (!fiscalKinds.includes(kind) || !fiscalDate.test(from) || !fiscalDate.test(to) || from>to) return error('Verifică perioada.',400);
    const {results}=await env.DB.prepare('SELECT d.*,o.data AS order_data FROM fiscal_documents d LEFT JOIN shop_orders o ON o.id=d.order_id WHERE d.kind=? AND d.date BETWEEN ? AND ? ORDER BY d.date DESC,d.number DESC,d.created_at DESC')
      .bind(kind,from,to).all();
    return json(results.map(({order_data,...row})=>({...row,value:row.kind==='invoice'?fiscalOrderValue(JSON.parse(row.value),JSON.parse(order_data),row.status==='draft'):JSON.parse(row.value)})));
  }
  if (!['PUT','POST','DELETE'].includes(method)) return error('Metodă nepermisă.',405);
  const data=await parse(request);
  if (!SHOP_ID.test(data?.id||'')) return error('Document invalid.',400);
  if (method==='DELETE') {
    const result=await env.DB.prepare("DELETE FROM fiscal_documents WHERE id=? AND status='draft'").bind(data.id).run();
    return result.meta.changes ? json({ok:true}) : error('Doar ciornele se pot șterge.',409);
  }
  if (method==='POST') {
    if (data.action==='void') {
      const result=await env.DB.prepare("UPDATE fiscal_documents SET status='void' WHERE id=? AND status='issued'").bind(data.id).run();
      return result.meta.changes ? json({ok:true}) : error('Documentul nu poate fi marcat anulat.',409);
    }
    if (data.action!=='issue') return error('Acțiune necunoscută.',400);
    const row=await env.DB.prepare("SELECT * FROM fiscal_documents WHERE id=? AND status='draft'").bind(data.id).first();
    if (!row) return error('Emite documentul dintr-o ciornă.',409);
    const value=JSON.parse(row.value);
    const profile=await getFiscalProfile(env);
    if (!profile.name || !profile.cif || !profile.address || !profile.city || !profile.county || !/^[A-Z]{2}$/.test(profile.country) ||
        !value.buyer.name || (row.kind==='invoice' && (!value.buyer.address || !value.buyer.city || !value.buyer.county || !/^[A-Z]{2}$/.test(value.buyer.country)))) {
      return error('Completează datele firmei și datele clientului înainte de emitere.',400);
    }
    let guard={sql:'',params:[]};
    if(value.discount?.manual){
      const {code,email,lineCount}=value.discount;
      try{
        const {discount}=await quoteFiscalDiscount(env,value.lines.slice(0,-lineCount),code,email,null);
        if(JSON.stringify(discount)!==JSON.stringify(value.discount))throw Error('Reducerea s-a schimbat.');
        guard=await promotionGuard(discount);
      }catch{
        return error('Codul de reducere nu mai este disponibil sau s-a modificat. Redeschide ciorna și verifică reducerea.',409);
      }
    }
    const series=profile[row.kind+'Series'], next=profile[row.kind+'Next'];
    const testInvoice=row.kind==='invoice' && profile.invoiceTestMode;
    const fallback="MAX(?,COALESCE((SELECT MAX(number)+1 FROM fiscal_documents WHERE kind=d.kind AND series=?),1))";
    const allocate=row.kind==='invoice' ? "COALESCE(("+freeInvoiceSQL+"),"+fallback+")" : fallback;
    const params=row.kind==='invoice'?[series,next,series]:[next,series];
    const modeGuard=row.kind==='invoice' ? " AND COALESCE((SELECT json_extract(value,'$.invoiceTestMode') FROM fiscal_profile WHERE id=1),0)=?" : '';
    const result=await env.DB.prepare(
      "UPDATE fiscal_documents AS d SET status='issued',series=?,number="+allocate+",value=? "+
      "WHERE id=? AND status='draft' AND value=? AND NOT EXISTS (SELECT 1 FROM fiscal_documents WHERE order_id=d.order_id AND kind='invoice' AND status='issued' AND d.kind='invoice')"+modeGuard+guard.sql
    ).bind(series,...params,JSON.stringify({...value,profile,testInvoice:Boolean(testInvoice)}),row.id,row.value,...(modeGuard?[Number(testInvoice)]:[]),...guard.params).run();
    return result.meta.changes ? json({ok:true}) : error('Ciorna s-a modificat, codul nu mai este disponibil sau există deja o factură emisă pentru comandă.',409);
  }
  const {kind,date}=data;
  if (!fiscalKinds.includes(kind) || !fiscalDate.test(date||'') || Number.isNaN(Date.parse(date)) ||
      new Date(date).toISOString().slice(0,10)!==date) return error('Verifică tipul și data documentului.',400);
  const buyer=fiscalFields(data.buyer,fiscalBuyerFields);
  buyer.country=buyer.country.toUpperCase();
  const lines=readFiscalLines(data.lines);
  const orderId=data.orderId || null;
  let orderData=null;
  if(orderId){
    const order=SHOP_ID.test(orderId)&&await env.DB.prepare("SELECT data FROM shop_orders WHERE id=? AND status='received'").bind(orderId).first();
    if(!order)return error('Comanda asociată nu este disponibilă.',400);
    orderData=JSON.parse(order.data);
    if(orderData.demo)return error('Comanda de simulare nu poate fi facturată.',400);
  }
  if(!buyer.name||(kind==='invoice'&&!validFiscalLines(lines))||
     (kind==='receipt'&&(!shopText(data.reason,240)||!Number.isInteger(data.amount)||data.amount<1||data.amount>100000000))){
    return error('Verifică beneficiarul, pozițiile sau suma.',400);
  }
  let priced={lines:[],discount:null};
  if(kind==='invoice'){
    try{priced=await quoteFiscalDiscount(env,lines,data.discountCode,data.discountEmail,orderData);}
    catch(cause){return error(cause.message,400);}
  }
  const due=shopText(data.due,10);
  if (due && (!fiscalDate.test(due) || due<date || Number.isNaN(Date.parse(due)))) return error('Verifică scadența.',400);
  let noteReference=null;
  if(data.noteId){
    if(!SHOP_ID.test(data.noteId))return error('Nota de comandă este invalidă.',400);
    const note=await env.DB.prepare("SELECT series,number FROM avator_order_notes WHERE id=? AND issued_at IS NOT NULL UNION ALL SELECT note_series,note_number FROM shop_orders WHERE id=? AND note_number IS NOT NULL AND purged_at IS NULL AND id NOT IN (SELECT id FROM launch_excluded_requests) LIMIT 1").bind(data.noteId,data.noteId).first();
    if(!note)return error('Nota de comandă nu este disponibilă.',400);
    noteReference=numberedReference(note.series,note.number);
  }
  const value={buyer,...priced,due,noteId:noteReference?data.noteId:null,noteReference,notes:shopText(data.notes,500),reason:shopText(data.reason,240),
    words:shopText(data.words,180),amount:kind==='receipt'?data.amount:documentTotals(priced.lines).gross,profile:await getFiscalProfile(env)};
  const result=await env.DB.prepare(
    "INSERT INTO fiscal_documents(id,kind,status,date,order_id,value) VALUES(?,?,'draft',?,?,?) "+
    "ON CONFLICT(id) DO UPDATE SET date=excluded.date,order_id=excluded.order_id,value=excluded.value WHERE fiscal_documents.status='draft' AND fiscal_documents.kind=excluded.kind"
  ).bind(data.id,kind,date,orderId,JSON.stringify(value)).run();
  return result.meta.changes ? json({id:data.id}) : error('Documentul este deja emis.',409);
}

async function fiscalBrandImage(request,env,id) {
  if (request.method==='GET' && fiscalImage.test(id||'')) {
    const object=await env.BUCKET.get('fiscal-brand/'+id);
    return object ? new Response(object.body,{headers:{'content-type':'image/png','cache-control':'private, no-store','x-content-type-options':'nosniff'}})
      : error('Imagine indisponibilă.',404);
  }
  if (request.method!=='POST' || id) return error('Metodă nepermisă.',405);
  const reader=request.body?.getReader();
  if (!reader) return error('Alege un fișier PNG.',400);
  const chunks=[];
  let size=0;
  for (;;) {
    const {value,done}=await reader.read();
    if (done) break;
    size+=value.byteLength;
    if (size>2*1024*1024) { await reader.cancel(); return error('Imaginea depășește 2 MB.',413); }
    chunks.push(value);
  }
  const bytes=new Uint8Array(size);
  let offset=0;
  for (const chunk of chunks) { bytes.set(chunk,offset); offset+=chunk.byteLength; }
  if (shopSignature(bytes,'photo')!=='image/png') return error('Alege o imagine PNG.',415);
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  const key=Array.from(hash,byte=>byte.toString(16).padStart(2,'0')).join('');
  await env.BUCKET.put('fiscal-brand/'+key,bytes,{httpMetadata:{contentType:'image/png'}});
  return json({id:key},201);
}

const giftCodePattern=/^CADOU-[A-F0-9]{20}$/;

const availableGift = "state = 'active' AND uses < max_uses AND (starts_at IS NULL OR starts_at <= ?) AND (ends_at IS NULL OR ends_at > ?)";

async function giftCardsEndpoint(request,env) {
  const {origin}=new URL(request.url);
  if(request.headers.has('origin') && request.headers.get('origin')!==origin) return error('Sursă nepermisă.',403);
  if(!await allowed(request,env)) return error('Acces de administrator necesar.',401);
  if(request.method==='GET'){
    const {results}=await env.DB.prepare("SELECT * FROM shop_gift_cards WHERE state<>'deleted' ORDER BY created_at DESC,code").all();
    return json(results);
  }
  if(!['POST','PATCH','DELETE'].includes(request.method)) return error('Metodă nepermisă.',405);
  const data=await parse(request);
  if(!data) return error('Datele cardului sunt invalide.',400);
  const editing=request.method==='PATCH';
  const code=shopCode(data.code);
  let current;
  if(request.method!=='POST'){
    if(!validShopCode(code)) return error('Cod de voucher invalid.',400);
    current=await env.DB.prepare('SELECT * FROM shop_gift_cards WHERE code=?').bind(code).first();
    if(!current||current.state==='deleted') return error('Cardul nu este disponibil.',404);
    const state=request.method==='DELETE'?'deleted':data.state;
    if(state){
      if(state!=='deleted'&&!['active','paused','cancelled'].includes(state)) return error('Stare nevalidă.',400);
      const changed=await env.DB.prepare(
        "UPDATE shop_gift_cards SET state=? WHERE code=? AND state<>'deleted' AND (state<>'cancelled' OR ?='deleted')"
      ).bind(state,code,state).run();
      return changed.meta.changes?json({ok:true}):error('Cardul anulat nu poate fi reactivat.',409);
    }
    if(current.state==='cancelled') return error('Cardul anulat nu poate fi editat.',409);
  }
  const batch=!editing&&data.mode==='batch';
  const anonymous=batch||(editing&&!current.recipient);
  const quantity=batch?data.quantity:1;
  if(!Number.isInteger(quantity)||quantity<1||quantity>100) return error('Alege între 1 și 100 de carduri pe lot.',400);
  const recipient=!anonymous&&typeof data?.recipient==='string'?data.recipient.trim():'';
  const recipientEmail=anonymous?'':String(data.recipientEmail??current?.recipient_email??'').trim();
  if(recipientEmail&&(recipientEmail.length>150||!emailAddress.test(recipientEmail)))return error('Verifică e-mailul destinatarului.',400);
  if(!anonymous&&(!recipient||recipient.length>100)) return error('Introdu un nume de cel mult 100 de caractere.',400);
  const percent=data.kind==='percent'?data.value:0;
  const amount=data.kind==='amount'?data.value:0;
  if(!Number.isInteger(data.value) || data.value<1 ||
     !((data.kind==='percent' && percent<=100) || (data.kind==='amount' && amount<=10000000))){
    return error('Verifică valoarea cardului cadou.',400);
  }
  const starts=promotionTime(data.starts), ends=promotionTime(data.ends);
  if(!starts||!ends||starts>=ends) return error('Verifică intervalul în ora României. Evită orele ambigue de la schimbarea orei.',400);
  const limit=anonymous?1:data.limit;
  if(!Number.isInteger(limit)||limit<1||limit>1000000) return error('Alege între 1 și 1.000.000 de utilizări.',400);
  const selected=data.productCodes??[];
  if(!Array.isArray(selected)||selected.length>24||new Set(selected).size!==selected.length||
     selected.some(code=>typeof code!=='string')) return error('Selectează cel mult 24 de produse distincte.',400);
  const items=selected.length?await storefrontProducts(env):[];
  const eligible=selected.map(code=>items.find(item=>item.code===code));
  if(eligible.some(item=>!item)) return error('Un produs selectat nu mai este disponibil.',400);
  const eligibleProducts=JSON.stringify(eligible.map(({code,title})=>({code,title})));
  if(editing){
    const changed=await env.DB.prepare(
      "UPDATE shop_gift_cards SET recipient=?,recipient_email=?,percent=?,amount_cents=?,starts_at=?,ends_at=?,max_uses=?,eligible_products=?,revision=revision+1 "+
      "WHERE code=? AND state IN ('active','paused') AND uses<=? AND revision=? RETURNING *"
    ).bind(recipient,recipientEmail,percent,amount,starts,ends,limit,eligibleProducts,code,limit,data.revision??-1).first();
    return changed?json(changed):error('Cardul s-a modificat sau limita aleasă este sub numărul de utilizări. Reîncarcă lista.',409);
  }
  const manualCode=typeof data.customCode==='string'?data.customCode.trim().toUpperCase():'';
  if(manualCode&&(batch||!validShopCode(manualCode))){
    return error('Pentru un card individual, folosește un cod propriu de 2–32 de litere, cifre, liniuțe sau underscore.',400);
  }
  const legacy=discountCodes((await shopSettings(env)).discounts);
  if(manualCode&&legacy.has(manualCode)) return error('Acest cod este deja rezervat. Alege altul.',409);
  const created=new Date().toISOString();
  for(let attempt=0;attempt<3;attempt++){
    const codes=new Set(manualCode?[manualCode]:[]);
    while(codes.size<quantity){
      const random=crypto.getRandomValues(new Uint8Array(10));
      const code='CADOU-'+Array.from(random,byte=>byte.toString(16).padStart(2,'0')).join('').toUpperCase();
      if(!legacy.has(code)) codes.add(code);
    }
    const {results}=await env.DB.prepare(
      'WITH candidates AS (SELECT value AS code FROM json_each(?)) '+
      'INSERT INTO shop_gift_cards(code,recipient,recipient_email,percent,amount_cents,created_at,starts_at,ends_at,max_uses,eligible_products) '+
      'SELECT code,?,?,?,?,?,?,?,?,? FROM candidates WHERE NOT EXISTS ('+
      'SELECT 1 FROM candidates AS chosen WHERE EXISTS (SELECT 1 FROM shop_promotions WHERE code=chosen.code) '+
      'OR EXISTS (SELECT 1 FROM shop_gift_cards WHERE code=chosen.code)) RETURNING *'
    ).bind(JSON.stringify([...codes]),recipient,recipientEmail,percent,amount,created,starts,ends,limit,eligibleProducts).all();
    if(results.length===quantity) return json(batch?results:results[0],201);
    if(manualCode) return error('Acest cod este deja rezervat. Alege altul.',409);
  }
  return error('Codul nu a putut fi generat. Încearcă din nou.',503);
}

const promotionUses = `(
  SELECT id,json_extract(data,'$.discountCode') AS code,json_extract(data,'$.discountEmailHash') AS email_hash,
    lower(trim(json_extract(data,'$.contact.email'))) AS email FROM shop_orders WHERE status='received'
  UNION ALL
  SELECT id,json_extract(value,'$.discount.code'),NULL,json_extract(value,'$.discount.email')
    FROM fiscal_documents WHERE kind='invoice' AND status IN ('issued','void') AND json_extract(value,'$.discount.manual')=1
)`;
const usedPromotion = 'FROM '+promotionUses+' WHERE code=?';
const promotionEmail = "(email_hash=? OR (email<>'' AND email=?))";

async function resolvePromotion(env,settings,code,email) {
  if (!code) return {percent:0,managed:false};
  const now=new Date().toISOString();
  const gift=await env.DB.prepare('SELECT percent,amount_cents,eligible_products,revision,('+availableGift+') AS available FROM shop_gift_cards WHERE code=?')
    .bind(now,now,code).first();
  if(gift){
    if(!gift.available) return {percent:0,gift:true};
    const eligible=gift.eligible_products===null?null:JSON.parse(gift.eligible_products);
    return {percent:gift.percent,amountCents:gift.amount_cents,gift:true,revision:gift.revision,
      productCodes:eligible?.map(item=>item.code)??[],wholeOrder:eligible?.length===0};
  }
  const promotion=await env.DB.prepare('SELECT * FROM shop_promotions WHERE code=?').bind(code).first();
  if (!promotion) return {percent:discountCodes(settings.discounts).get(code)||0,managed:false};
  if (!promotion.starts_at) return {percent:promotion.state==='active'?promotion.percent:0,managed:false};
  if (promotion.state!=='active' || promotion.starts_at>now || promotion.ends_at<=now) return {percent:0,managed:true};
  const usage=await env.DB.prepare('SELECT count(*) AS uses, max(CASE WHEN '+promotionEmail+' THEN 1 ELSE 0 END) AS used '+usedPromotion)
    .bind(email?await shopHash(email.toLowerCase()):null,email.toLowerCase(),code).first();
  return {percent:usage.uses<promotion.max_uses&&!usage.used?promotion.percent:0,managed:true};
}

async function promotionGuard(discount){
  const {code,gift,managed,revision,percent,email}=discount;
  if(!code)return {sql:'',params:[]};
  const now=new Date().toISOString();
  if(gift)return {sql:' AND EXISTS (SELECT 1 FROM shop_gift_cards WHERE code=? AND revision=? AND '+availableGift+')',
    params:[code,revision??0,now,now]};
  if(!managed)return {sql:" AND NOT EXISTS (SELECT 1 FROM shop_promotions WHERE code=? AND (state<>'active' OR starts_at<>'' OR percent<>?))",
    params:[code,percent]};
  return {sql:" AND EXISTS (SELECT 1 FROM shop_promotions p WHERE p.code=? AND p.state='active' "+
      'AND p.starts_at<=? AND p.ends_at>? AND p.percent=? AND (SELECT count(*) '+usedPromotion+')<p.max_uses '+
      'AND NOT EXISTS (SELECT 1 '+usedPromotion+' AND '+promotionEmail+'))',
    params:[code,now,now,percent,code,code,email?await shopHash(email.toLowerCase()):null,email.toLowerCase()]};
}

async function completePromotionOrder(env,id,data) {
  const update="UPDATE shop_orders SET status='received' WHERE id=? AND status='draft'";
  const guard=await promotionGuard({code:data.discountCode,gift:data.discountGift,managed:data.discountManaged,
    revision:data.giftRevision,percent:data.discountPercent,email:data.contact?.email});
  return env.DB.prepare(update+guard.sql).bind(id,...guard.params).run();
}

const promotionClock=new Intl.DateTimeFormat('sv-SE',{
  timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});
function promotionTime(value) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value||'')) return;
  const time=Date.parse(value+'Z');
  if (!Number.isFinite(time)) return;
  const candidates=[2,3].map(offset=>new Date(time-offset*3600000))
    .filter(candidate=>promotionClock.format(candidate).replace(' ','T')===value);
  if(candidates.length===1)return candidates[0].toISOString();
}

async function promotionsEndpoint(request,env) {
  const {origin}=new URL(request.url);
  if(request.headers.has('origin') && request.headers.get('origin')!==origin) return error('Sursă nepermisă.',403);
  if(!await allowed(request,env)) return error('Acces de administrator necesar.',401);
  const settings=await shopSettings(env);
  const legacy=discountCodes(settings.discounts);
  if(request.method==='GET'){
    const {results}=await env.DB.prepare(
      "SELECT p.*, (SELECT count(*) FROM "+promotionUses+" WHERE code=p.code) AS uses "+
      'FROM shop_promotions p ORDER BY p.starts_at DESC,p.code'
    ).all();
    const known=new Set(results.map(row=>row.code));
    return json([...results.filter(row=>row.state!=='deleted'),...[...legacy].filter(([code])=>!known.has(code))
      .map(([code,percent])=>({code,percent,state:'legacy'}))]);
  }
  if(!['POST','PATCH','DELETE'].includes(request.method))return error('Metodă nepermisă.',405);
  const data=await parse(request);
  const code=shopCode(data?.code);
  if(!validShopCode(code))return error('Cod invalid. Folosește 2–32 de litere, cifre, liniuțe sau underscore.',400);
  const current=await env.DB.prepare('SELECT * FROM shop_promotions WHERE code=?').bind(code).first();
  if(request.method==='DELETE'){
    if(current)await env.DB.prepare("UPDATE shop_promotions SET state='deleted' WHERE code=?").bind(code).run();
    else if(legacy.has(code))await env.DB.prepare("INSERT INTO shop_promotions(code,percent,starts_at,ends_at,max_uses,state) VALUES(?,?,'','',1,'deleted') ON CONFLICT(code) DO NOTHING")
      .bind(code,legacy.get(code)).run();
    else return error('Codul nu există.',404);
    return json({ok:true});
  }
  if(request.method==='PATCH' && ['active','paused','cancelled'].includes(data.state)){
    const state=data.state==='active'?'active':'paused';
    const cancelled=Number(data.state==='cancelled');
    if(!current&&legacy.has(code)){
      const added=await env.DB.prepare("INSERT INTO shop_promotions(code,percent,starts_at,ends_at,max_uses,state,cancelled) VALUES(?,?,'','',1,?,?) ON CONFLICT(code) DO NOTHING")
        .bind(code,legacy.get(code),state,cancelled).run();
      if(added.meta.changes)return json({ok:true});
    }
    const changed=await env.DB.prepare("UPDATE shop_promotions SET state=?,cancelled=? WHERE code=? AND state<>'deleted' AND cancelled=0")
      .bind(state,cancelled,code).run();
    return changed.meta.changes?json({ok:true}):error('Codul nu este disponibil pentru această acțiune.',409);
  }
  if(request.method==='POST' && giftCodePattern.test(code))return error('Prefixul CADOU este rezervat cardurilor cadou.',400);
  if(request.method==='POST' && (current||legacy.has(code)))return error('Codul a mai fost folosit. Alege alt cod.',409);
  if(request.method==='PATCH' && ((!current&&!legacy.has(code))||current?.state==='deleted'||current?.cancelled))return error('Codul nu este disponibil.',404);
  const starts=promotionTime(data.starts), ends=promotionTime(data.ends);
  if(!starts||!ends||starts>=ends)return error('Verifică intervalul în ora României. Evită orele ambigue de la schimbarea orei.',400);
  if(!Number.isInteger(data.percent)||data.percent<1||data.percent>100||
     !Number.isInteger(data.limit)||data.limit<1||data.limit>1000000)return error('Verifică procentul și limita de utilizări.',400);
  const sql='INSERT INTO shop_promotions(code,percent,starts_at,ends_at,max_uses,state) SELECT ?,?,?,?,?,? '+
    'WHERE NOT EXISTS(SELECT 1 FROM shop_gift_cards WHERE code=?) ';
  const changed=await env.DB.prepare(sql+(request.method==='POST'?'ON CONFLICT(code) DO NOTHING':
    "ON CONFLICT(code) DO UPDATE SET percent=excluded.percent,starts_at=excluded.starts_at,ends_at=excluded.ends_at,max_uses=excluded.max_uses WHERE shop_promotions.state<>'deleted' AND shop_promotions.cancelled=0"))
    .bind(code,data.percent,starts,ends,data.limit,current?.state||'active',code).run();
  return changed.meta.changes?json({ok:true}):error('Codul nu mai poate fi salvat sau este rezervat unui card cadou.',409);
}

const allNotificationEvents='(SELECT * FROM admin_notification_events WHERE request_id NOT IN (SELECT id FROM launch_excluded_requests) UNION ALL SELECT * FROM partner_notification_events)';
async function adminNotifications(request,env) {
  const {origin,searchParams}=new URL(request.url);
  if (request.headers.has('origin') && request.headers.get('origin')!==origin) return error('Sursă nepermisă.',403);
  if (!await allowed(request,env)) return error('Acces de administrator necesar.',401);
  if (request.method==='GET') {
    const offset=Number(searchParams.get('offset')||0);
    if(!Number.isSafeInteger(offset)||offset<0||offset>100000)return error('Pagină invalidă.',400);
    const filter=searchParams.get('unread')==='1'?' WHERE r.event_id IS NULL':'';
    const [page,count]=await Promise.all([
      env.DB.prepare('SELECT e.*,r.read_at,o.order_series,o.order_number FROM '+allNotificationEvents+' e LEFT JOIN admin_notification_reads r USING(event_id) LEFT JOIN shop_orders o ON o.id=e.request_id'+
        filter+' ORDER BY e.created_at DESC,e.event_id DESC LIMIT 41 OFFSET ?').bind(offset).all(),
      env.DB.prepare('SELECT count(*) AS unread FROM '+allNotificationEvents+' e LEFT JOIN admin_notification_reads r USING(event_id) WHERE r.event_id IS NULL').first()
    ]);
    return json({events:page.results.slice(0,40).map(row=>({...row,reference:row.order_number?'Comandă '+numberedReference(row.order_series,row.order_number):row.reference})),more:page.results.length>40,unread:count.unread});
  }
  if(request.method!=='PATCH')return error('Metodă nepermisă.',405);
  const data=await parse(request);
  if(data?.all===true){
    await env.DB.prepare('INSERT OR IGNORE INTO admin_notification_reads(event_id) SELECT event_id FROM '+allNotificationEvents).run();
  } else {
    const event=field(data?.event);
    if(event.length>90||!/^(?:request|termination):[a-f0-9-]+$|^proof:[a-f0-9-]+:[a-f0-9-]+$/i.test(event))return error('Notificare invalidă.',400);
    await env.DB.prepare('INSERT OR IGNORE INTO admin_notification_reads(event_id) SELECT event_id FROM '+allNotificationEvents+' WHERE event_id=?')
      .bind(event).run();
  }
  return json({ok:true});
}

const legacyOrderReference=id=>'AVT-C-'+id.slice(0,8).toUpperCase();
const numberedReference=(series,number)=>series&&number?series+'-'+String(number).padStart(4,'0'):null;
const orderReference=order=>numberedReference(order.order_series,order.order_number)||legacyOrderReference(order.id);

async function assignOrderNumbers(env,id,includeOrder=true) {
  // One SQLite write allocates both numbers, under the same uniqueness constraints.
  await env.DB.prepare(
    'UPDATE shop_orders AS o SET '+
    'order_series=CASE WHEN ?=1 THEN COALESCE(order_series,(SELECT order_series FROM order_numbering WHERE id=1)) ELSE order_series END, '+
    'order_number=CASE WHEN ?=1 THEN COALESCE(order_number, (SELECT MAX(n.order_next,COALESCE((SELECT MAX(t.order_number)+1 FROM shop_orders t WHERE t.order_series=n.order_series),1)) FROM order_numbering n WHERE n.id=1)) ELSE order_number END, '+
    'note_issued_at=COALESCE(note_issued_at,?), '+
    'note_series=COALESCE(note_series,(SELECT note_series FROM order_numbering WHERE id=1)), '+
    'note_number=COALESCE(note_number,('+nextNoteSQL+')) '+
    "WHERE id=? AND status='received' AND purged_at IS NULL AND note_deleted=0"
  ).bind(Number(includeOrder),Number(includeOrder),new Date().toISOString(),id).run();
}

function customerOrderDocument(order,profile) {
  const data=JSON.parse(order.data);
  const fiscalPublic=Object.fromEntries(['name','cif','registration','address','city','county','postcode','country','email','phone']
    .map(field=>[field,profile[field]]));
  return {id:order.id,reference:orderReference(order),noteReference:numberedReference(order.note_series,order.note_number),
    total:order.total,created_at:order.created_at,note_issued_at:order.note_issued_at,profile:fiscalPublic,
    data:{contact:data.contact,items:data.items,shipping:data.shipping,packaging:data.packaging,discount:data.discount,demo:data.demo}};
}

async function deleteArchivedOrder(env,id,data){
  if(data?.confirm!=='DELETE')return error('Confirmarea ștergerii definitive este necesară.',400);
  const row=await env.DB.prepare('SELECT archived_at FROM shop_orders WHERE id=?').bind(id).first();
  if(!row?.archived_at)return error('Comanda trebuie să fie în arhivă.',409);
  const db=env.DB;
  const archived='EXISTS(SELECT 1 FROM shop_orders WHERE id=? AND archived_at IS NOT NULL)';
  const statements=[
    db.prepare('DELETE FROM store_files WHERE key GLOB ? AND '+archived).bind('shop/'+id+'/*',id),
    db.prepare('DELETE FROM admin_notification_reads WHERE (event_id=? OR event_id GLOB ?) AND '+archived).bind('request:'+id,'proof:'+id+':*',id)
  ];
  for(const table of ['shop_order_files','shop_order_emails','partner_commissions']){
    statements.push(db.prepare('DELETE FROM '+table+' WHERE order_id=? AND '+archived).bind(id,id));
  }
  statements.push(
    db.prepare("DELETE FROM fiscal_documents WHERE order_id=? AND status='draft' AND "+archived).bind(id,id),
    db.prepare('UPDATE fiscal_documents SET order_id=NULL WHERE order_id=? AND '+archived).bind(id,id),
    db.prepare('DELETE FROM avator_requests WHERE id=? AND '+archived).bind(id,id),
    db.prepare('DELETE FROM launch_excluded_requests WHERE id=? AND '+archived).bind(id,id),
    db.prepare('DELETE FROM shop_orders WHERE id=? AND archived_at IS NOT NULL').bind(id)
  );
  const results=await db.batch(statements);
  return results.at(-1).meta.changes
    ?json({ok:true,deletedFiles:results[0].meta.changes})
    :error('Comanda nu mai este în arhivă.',409);
}

async function orderManagement(request,env) {
  const {pathname,origin,searchParams}=new URL(request.url);
  if(request.headers.has('origin') && request.headers.get('origin')!==origin)return error('Sursă nepermisă.',403);
  if(!await allowed(request,env))return error('Acces de administrator necesar.',401);
  const [route,id]=pathname.split('/').slice(4);
  const method=request.method;
  if(route==='arhiva-lista'&&method==='GET'){
    const filter=searchParams.get('view')==='active'?'archived_at IS NULL':'archived_at IS NOT NULL';
    const offset=Number(searchParams.get('offset')||0);
    if(!Number.isSafeInteger(offset)||offset<0)return error('Pagină nevalidă.',400);
    const {results}=await env.DB.prepare("SELECT id,order_series,order_number,total,archived_at,created_at,status,COALESCE(json_extract(data,'$.contact.name'),'') AS name FROM shop_orders WHERE "+filter+" ORDER BY created_at DESC,id LIMIT 51 OFFSET ?").bind(offset).all();
    const counts=await env.DB.prepare("SELECT COUNT(*) AS total,COALESCE(SUM(archived_at IS NULL),0) AS active FROM shop_orders").first();
    return json({rows:results.slice(0,50).map(row=>({...row,reference:orderReference(row)})),counts,more:results.length>50});
  }
  if(['arhiva-selectie','arhiva-zip-selectie'].includes(route)&&method==='POST'){
    const data=await parse(request), ids=data?.ids;
    if(!Array.isArray(ids)||!ids.length||ids.length>50||new Set(ids).size!==ids.length||
      !ids.every(id=>typeof id==='string'&&SHOP_ID.test(id)))return error('Selectează între 1 și 50 de comenzi.',400);
    const where='id IN ('+ids.map(()=>'?').join(',')+')';
    if(route==='arhiva-selectie'){
      const changed=await env.DB.prepare('UPDATE shop_orders SET archived_at=? WHERE archived_at IS NULL AND '+where)
        .bind(new Date().toISOString(),...ids).run();
      return json({archived:changed.meta.changes});
    }
    const {results}=await env.DB.prepare('SELECT * FROM shop_orders WHERE '+where+' ORDER BY created_at,id').bind(...ids).all();
    if(results.length!==ids.length)return error('Una dintre comenzile selectate nu mai este disponibilă.',409);
    const matchingRows=await Promise.all([
      ['avator_requests','id'],['shop_order_files','order_id'],['fiscal_documents','order_id'],
      ['shop_order_emails','order_id'],['partner_commissions','order_id']
    ].map(async ([table,column])=>{
      const query=where.replace(/^id/,column);
      return (await env.DB.prepare('SELECT * FROM '+table+' WHERE '+query).bind(...ids).all()).results;
    }));
    const entries=[];
    for(const order of results){
      const [requests,...sources]=matchingRows.map((rows,index)=>rows.filter(row=>row[index===0?'id':'order_id']===order.id));
      const backup=await orderBackup(env,order,true,[requests[0],...sources.map(results=>({results}))]);
      if(backup instanceof Response)return backup;
      for(const entry of backup)entries.push({...entry,name:orderReference(order)+'-'+order.id.slice(0,8)+'/'+entry.name});
    }
    return orderArchiveStream(zipFiles(entries),'AVATOR-comenzi.zip',true);
  }
  if(route==='arhiva-toate'&&method==='POST'){
    const result=await env.DB.prepare('UPDATE shop_orders SET archived_at=? WHERE archived_at IS NULL').bind(new Date().toISOString()).run();
    return json({archived:result.meta.changes});
  }
  if(route==='reset-comenzi'&&method==='POST'){
    const result=await env.DB.prepare("UPDATE order_numbering SET order_next=1,note_next=1 WHERE id=1 AND NOT EXISTS(SELECT 1 FROM shop_orders)").run();
    return result.meta.changes?json({ok:true}):error('Șterge comenzile rămase în arhivă înainte de resetare.',409);
  }
  if(route==='numere'){
    if(method==='GET')return json(await env.DB.prepare('SELECT * FROM order_numbering WHERE id=1').first());
    if(method!=='PUT')return error('Metodă nepermisă.',405);
    const data=await parse(request);
    const orderSeries=shopText(data?.order_series,16).toUpperCase(), noteSeries=shopText(data?.note_series,16).toUpperCase();
    if(!fiscalSeries.test(orderSeries)||!fiscalSeries.test(noteSeries)||
       ![data?.order_next,data?.note_next].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=99999999))return error('Verifică seriile și numerele de pornire.',400);
    await env.DB.prepare('UPDATE order_numbering SET order_series=?,order_next=?,note_series=?,note_next=? WHERE id=1')
      .bind(orderSeries,data.order_next,noteSeries,data.note_next).run();
    return json({ok:true});
  }
  if(route==='raport' && method==='GET'){
    const from=searchParams.get('from')||'0001-01-01', to=searchParams.get('to')||'9999-12-31';
    const kind=searchParams.get('kind')==='note'?'note':'order';
    if(!fiscalDate.test(from)||!fiscalDate.test(to)||from>to)return error('Verifică perioada raportului.',400);
    const filter=kind==='note'?' AND o.note_number IS NOT NULL':'';
    const dateColumn=kind==='note'?'o.note_issued_at':'o.created_at';
    const lower=from==='0001-01-01'?'0001-01-01':promotionTime(from+'T00:00');
    const dayAfter=new Date(Date.parse(to+'T00:00Z')+86400000);
    const upper=to==='9999-12-31'?'9999-12-31T23:59:59':Number.isFinite(dayAfter.valueOf())&&promotionTime(dayAfter.toISOString().slice(0,10)+'T00:00');
    if(!lower||!upper)return error('Verifică perioada raportului.',400);
    const {results}=await env.DB.prepare(
      'SELECT o.id,o.created_at,o.note_issued_at,o.order_series,o.order_number,o.note_series,o.note_number,o.total,o.archived_at,o.purged_at, '+
      "json_extract(o.data,'$.contact.name') AS name,json_extract(o.data,'$.contact.delivery') AS delivery,json_extract(o.data,'$.demo') AS demo,COALESCE(r.state,json_extract(o.data,'$.closingState'),'new') AS state "+
      "FROM shop_orders o LEFT JOIN avator_requests r ON r.id=o.id WHERE o.status='received' AND o.id NOT IN (SELECT id FROM launch_excluded_requests) AND "+dateColumn+" >= ? AND "+dateColumn+" < ?"+
      filter+' ORDER BY '+dateColumn+' DESC,o.id DESC'
    ).bind(lower,upper).all();
    return json({rows:results.map(row=>({...row,reference:orderReference(row),noteReference:numberedReference(row.note_series,row.note_number)}))});
  }
  if(!SHOP_ID.test(id||''))return error('Comandă indisponibilă.',404);
  if(route==='arhiva-zip'&&method==='GET'){
    const archived=await env.DB.prepare('SELECT * FROM shop_orders WHERE id=? AND archived_at IS NOT NULL').bind(id).first();
    return archived?orderBackup(env,archived,true):error('Comanda nu este în arhivă.',404);
  }
  if(route==='arhiva'&&method==='DELETE')return deleteArchivedOrder(env,id,await parse(request));
  const row=await env.DB.prepare("SELECT * FROM shop_orders WHERE id=? AND status='received' AND purged_at IS NULL").bind(id).first();
  if(!row)return error('Comandă indisponibilă.',404);
  if(route==='backup'&&method==='GET')return orderBackup(env,row);
  if(route==='fisa'){
    if(method==='GET'){
      const [workflow, history]=await Promise.all([
        env.DB.prepare('SELECT '+workflowStageSQL+' AS stage,'+paymentStageSQL+' AS payment,o.due_date,o.internal_notes,o.workflow_revision FROM shop_orders o LEFT JOIN avator_requests r ON r.id=o.id WHERE o.id=?').bind(id).first(),
        env.DB.prepare('SELECT recipient,subject,attachments,attachment_count,sent_at FROM shop_order_emails WHERE order_id=? ORDER BY sent_at DESC,id DESC').bind(id).all()
      ]);
      return json({workflow,history:history.results.map(entry=>({...entry,attachments:JSON.parse(entry.attachments)}))});
    }
    if(method!=='PATCH')return error('Metodă nepermisă.',405);
    const data=await parse(request), due=data?.due||null;
    if(!orderStages.includes(data?.stage)||!paymentStages.includes(data?.payment)||!Number.isSafeInteger(data?.revision)||
      typeof data?.notes!=='string'||data.notes.length>4000||
      (due&&(!fiscalDate.test(due)||!Number.isFinite(Date.parse(due))||new Date(due).toISOString().slice(0,10)!==due)))
      return error('Verifică stadiul, plata, termenul și observațiile.',400);
    const result=await env.DB.prepare("UPDATE shop_orders SET workflow_stage=?,payment_stage=?,due_date=?,internal_notes=?,workflow_revision=workflow_revision+1 WHERE id=? AND workflow_revision=? AND purged_at IS NULL AND purge_started_at IS NULL")
      .bind(data.stage,data.payment,due,data.notes.trim(),id,data.revision).run();
    return result.meta.changes?json({revision:data.revision+1}):error('Fișa a fost modificată între timp. Reîncarcă pagina înainte de a salva.',409);
  }
  if(route==='nota' && method==='POST'){
    await assignOrderNumbers(env,id,false);
    const numbered=await env.DB.prepare('SELECT * FROM shop_orders WHERE id=?').bind(id).first();
    if(numbered?.note_deleted)return error('Nota de comandă a fost ștearsă definitiv.',410);
    const profile=await getFiscalProfile(env);
    return json({...customerOrderDocument(numbered,profile),profile});
  }
  if(route==='email') return orderEmail(request,env,row);
  if(route==='arhiva' && method==='PATCH'){
    const data=await parse(request);
    if(typeof data?.archive!=='boolean')return error('Alege starea arhivei.',400);
    const result=await env.DB.prepare('UPDATE shop_orders SET archived_at=? WHERE id=? AND purged_at IS NULL AND purge_started_at IS NULL')
      .bind(data.archive?new Date().toISOString():null,id).run();
    return result.meta.changes?json({ok:true}):error('Ștergerea a început. Poți relua ștergerea din arhivă.',409);
  }
  return error('Metodă nepermisă.',405);
}

const numberTypes={
  order:{label:'Comenzi',series:'CMD',source:'order_series',number:'order_number'},
  note:{label:'Note de comandă',series:'NC',source:'note_series',number:'note_number'},
  invoice:{label:'Facturi',series:'AVT',source:'invoiceSeries',number:'invoiceNext'},
  receipt:{label:'Chitanțe',series:'CHI',source:'receiptSeries',number:'receiptNext'},
  contract:{label:'Contracte promotori',series:'PR',source:'series',number:'next'}
};
const numberRowsSQL=`
 SELECT 'order' AS kind,order_series AS series,order_number AS number,created_at AS date,
 CASE WHEN id IN (SELECT id FROM launch_excluded_requests) THEN 'Exclus' WHEN archived_at IS NOT NULL THEN 'Arhivat' ELSE 'Înregistrat' END AS state,id,'' AS code
 FROM shop_orders WHERE order_number IS NOT NULL
 UNION ALL SELECT 'note',note_series,note_number,note_issued_at,
 CASE WHEN id IN (SELECT id FROM launch_excluded_requests) THEN 'Exclus' ELSE 'Înregistrat' END,id,'' FROM shop_orders WHERE note_number IS NOT NULL
 UNION ALL SELECT 'note',series,number,issued_at,'Emis',id,'' FROM avator_order_notes WHERE number IS NOT NULL
 UNION ALL SELECT kind,series,number,date,CASE status WHEN 'void' THEN 'Anulat' ELSE 'Emis' END,id,'' FROM fiscal_documents WHERE number IS NOT NULL
 UNION ALL SELECT 'contract',series,number,issued_at,CASE state WHEN 'cancelled' THEN 'Anulat' WHEN 'terminated' THEN 'Încetat' ELSE 'Înregistrat' END,id,code FROM partner_contracts
`;
async function numberRegister(request,env){
  const {origin,searchParams}=new URL(request.url);
  if(request.headers.has('origin')&&request.headers.get('origin')!==origin)return error('Sursă nepermisă.',403);
  if(!await allowed(request,env))return error('Acces de administrator necesar.',401);
  if(request.method==='GET'){
    const kind=searchParams.get('kind')||'', series=searchParams.get('series')||'', offset=Number(searchParams.get('offset')||0);
    if((kind&&!Object.hasOwn(numberTypes,kind))||(series&&!fiscalSeries.test(series))||!Number.isSafeInteger(offset)||offset<0)return error('Filtre nevalide.',400);
    const [order,fiscal,partner,used,page]=await Promise.all([
      env.DB.prepare('SELECT * FROM order_numbering WHERE id=1').first(),
      getFiscalProfile(env),partnerSettings(env),
      env.DB.prepare('SELECT kind,series,MAX(number) AS last,COUNT(*) AS total FROM ('+numberRowsSQL+') GROUP BY kind,series ORDER BY kind,series').all(),
      env.DB.prepare('SELECT * FROM ('+numberRowsSQL+') WHERE (?=\'\' OR kind=?) AND (?=\'\' OR series=?) ORDER BY date DESC,kind,series,number DESC LIMIT 101 OFFSET ?').bind(kind,kind,series,series,offset).all()
    ]);
    const free=await env.DB.prepare(freeInvoiceSQL).bind(fiscal.invoiceSeries||numberTypes.invoice.series).first();
    const noteNumber=await env.DB.prepare(nextNoteSQL).first();
    const configured=Object.entries(numberTypes).map(([key,type])=>{
      const profile=key==='order'||key==='note'?order:key==='contract'?partner:fiscal;
      const active=profile[type.source]||type.series;
      const start=(key==='order'||key==='note'?profile[key+'_next']:profile[type.number])||1;
      const last=used.results.find(row=>row.kind===key&&row.series===active)?.last||0;
      return {kind:key,label:type.label,series:active,defaultSeries:type.series,start,last,next:key==='note'?noteNumber.next:key==='invoice'&&free?.available?free.available:Math.max(start,last+1)};
    });
    return json({configured,series:used.results,rows:page.results.slice(0,100),more:page.results.length>100});
  }
  if(request.method!=='PUT')return error('Metodă nepermisă.',405);
  const data=await parse(request), kind=data?.kind;
  if(!Object.hasOwn(numberTypes,kind)||!['save','reset','clear'].includes(data?.action))return error('Operațiune nevalidă.',400);
  const type=numberTypes[kind];
  const series=data.action==='clear'?type.series:shopText(data.series,16).toUpperCase();
  const start=data.action==='save'?data.start:1;
  if(!fiscalSeries.test(series)||!Number.isSafeInteger(start)||start<1||start>99999999)return error('Verifică seria și numărul.',400);
  if(kind==='order'||kind==='note'){
    await env.DB.prepare('UPDATE order_numbering SET '+type.source+'=?,'+kind+'_next=? WHERE id=1').bind(series,start).run();
  }else{
    const table=kind==='contract'?'partner_contract_settings':'fiscal_profile';
    const initial=kind==='contract'?await partnerSettings(env):defaultFiscalProfile;
    const patch=JSON.stringify({[type.source]:series,[type.number]:start});
    await env.DB.prepare('INSERT INTO '+table+'(id,value) VALUES(1,json_patch(?,?)) ON CONFLICT(id) DO UPDATE SET value=json_patch('+table+'.value,?)')
      .bind(JSON.stringify(initial),patch,patch).run();
  }
  return json({ok:true});
}

const backupEncoder=new TextEncoder();
const backupPadding=size=>new Uint8Array((512-size%512)%512);
function backupHeader(name,size){
  const header=new Uint8Array(512);
  const write=(offset,value)=>header.set(backupEncoder.encode(value),offset);
  const octal=(value,width)=>value.toString(8).padStart(width-1,'0')+'\0';
  write(0,name);write(100,octal(0o600,8));write(108,octal(0,8));write(116,octal(0,8));
  write(124,octal(size,12));write(136,octal(Math.floor(Date.now()/1000),12));
  header.fill(32,148,156);write(156,'0');write(257,'ustar\0');write(263,'00');
  write(148,header.reduce((sum,byte)=>sum+byte,0).toString(8).padStart(6,'0')+'\0 ');
  return header;
}
async function orderBackup(env,order,zip=false,backupRows){
  if(order.purge_started_at&&!zip)return error('Comanda este în curs de ștergere.',409);
  const [request,files,documents,emails,commissions]=backupRows||await Promise.all([
    env.DB.prepare('SELECT * FROM avator_requests WHERE id=?').bind(order.id).first(),
    env.DB.prepare('SELECT * FROM shop_order_files WHERE order_id=?').bind(order.id).all(),
    env.DB.prepare('SELECT * FROM fiscal_documents WHERE order_id=?').bind(order.id).all(),
    env.DB.prepare('SELECT * FROM shop_order_emails WHERE order_id=?').bind(order.id).all(),
    env.DB.prepare('SELECT * FROM partner_commissions WHERE order_id=?').bind(order.id).all()
  ]);
  if(!request&&!zip)return error('Solicitarea asociată nu este disponibilă.',409);
  const entries=files.results.map(file=>({name:'shop/'+order.id+'/'+file.file_id,size:file.size}));
  const brandIds=new Set();
  for(const entry of documents.results){
    const profile=JSON.parse(entry.value).profile||{};
    for(const field of ['logo','stamp','signature'])if(fiscalImage.test(profile[field]||''))brandIds.add(profile[field]);
  }
  for(const id of brandIds)entries.push({name:'fiscal-brand/'+id});
  for(const entry of entries){
    const object=await env.BUCKET.head(entry.name);
    if(!object||(entry.size!=null&&object.size!==entry.size))return error('Lipsește un fișier sau dimensiunea lui s-a schimbat. Copia nu a fost generată.',409);
    entry.size=object.size;
    entry.etag=object.etag;
  }
  const manifest=backupEncoder.encode(JSON.stringify({
    version:1,created_at:new Date().toISOString(), entries,
    rows:{shop_orders:[order],avator_requests:request?[request]:[],shop_order_files:files.results,fiscal_documents:documents.results,
      shop_order_emails:emails.results,partner_commissions:commissions.results}
  }));
  async function* content(){
    yield backupHeader('manifest.json',manifest.length);yield manifest;yield backupPadding(manifest.length);
    for(const entry of entries){
      const object=await env.BUCKET.get(entry.name);
      if(!object||object.size!==entry.size||object.etag!==entry.etag)throw Error('Fișierul s-a schimbat în timpul exportului.');
      yield backupHeader(entry.name,entry.size);
      const reader=object.body.getReader();
      try{
        for(let part=await reader.read();!part.done;part=await reader.read())yield part.value;
      }finally{await reader.cancel();reader.releaseLock();}
      yield backupPadding(entry.size);
    }
    yield new Uint8Array(1024);
  }
  if(!zip)return orderArchiveStream(content(),'AVATOR-backup-'+orderReference(order)+'.tar',false);
  const zipEntries=[
    {name:'manifest.json',size:manifest.length,body:async function*(){yield manifest;}},
    ...entries.map(entry=>({...entry,body:async function*(){
      const object=await env.BUCKET.get(entry.name);
      if(!object||object.size!==entry.size||object.etag!==entry.etag)throw Error('Fișierul s-a schimbat în timpul exportului.');
      yield* object.body;
    }}))
  ];
  if(backupRows)return zipEntries;
  return orderArchiveStream(zipFiles(zipEntries),'AVATOR-backup-'+orderReference(order)+'.zip',true);
}

function orderArchiveStream(iterator,filename,zip){
  const stream=new ReadableStream({
    async pull(controller){
      try{const item=await iterator.next();if(item.done)controller.close();else controller.enqueue(item.value);}
      catch(error){controller.error(error);}
    },
    cancel(){return iterator.return();}
  });
  return new Response(stream,{headers:{'content-type':zip?'application/zip':'application/x-tar',
    'content-disposition':'attachment; filename="'+filename+'"','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}

async function partnerCode(env,settings,code){
  if(!code)return {valid:true,rate:null};
  const item=await env.DB.prepare('SELECT rate,active,code_state,archived_at FROM shop_partners WHERE code=?').bind(code).first();
  if(!item)return {valid:promoterCodes(settings.promoters).has(code),rate:null};
  if(!item.active||item.archived_at||item.code_state!=='active')return {valid:false,rate:item.rate};
  const contract=await env.DB.prepare('SELECT * FROM partner_contracts WHERE code=? ORDER BY issued_at DESC,id DESC LIMIT 1').bind(code).first();
  return {valid:!contract||['active','ending'].includes(partnerContractState(contract)),rate:item.rate};
}
const partnerDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Bucharest'}).format(new Date());
function partnerContractState(row){
  if(row.state!=='active')return row.state;
  const {start,end}=JSON.parse(row.value);
  const today=partnerDay();
  if(start>today)return 'pending';
  return end&&end<today?'expired':'active';
}
const contractRow=row=>({...row,status:partnerContractState(row),value:JSON.parse(row.value)});
function partnerEnd(start,duration){
  const months={quarter:3,year:12,twoYears:24}[duration];
  if(!months)return '';
  const [year,month,day]=start.split('-').map(Number);
  const end=new Date(Date.UTC(year,month-1+months,1));
  const last=new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth()+1,0)).getUTCDate();
  end.setUTCDate(Math.min(day,last));
  return end.toISOString().slice(0,10);
}
function partnerHistory(env,code,subject,action,at){
  return env.DB.prepare('INSERT INTO partner_history(id,code,subject,action,created_at) VALUES(?,?,?,?,?)')
    .bind(crypto.randomUUID(),code,subject,action,at);
}
const partnerFields={address:170,cif:25,registration:45,email:130,iban:40,representative:110};
const partnerFirmFields={name:150,address:180,cif:25,registration:45,email:130,iban:40,representative:110};
const partnerCommission=(base,rate)=>Math.round(base*rate/100);

async function partnerSettings(env){
  const row=await env.DB.prepare('SELECT value FROM partner_contract_settings WHERE id=1').first();
  if(row)return JSON.parse(row.value);
  const fiscal=await getFiscalProfile(env);
  return {...fiscalFields(fiscal,partnerFirmFields),series:'PR',next:1,header:'',stamp:fiscal.stamp||''};
}
async function partnerAssetExists(env,id) {
  return typeof id==='string'&&fiscalImage.test(id)&&Boolean(await env.BUCKET.head('fiscal-brand/'+id));
}
async function partnerSales(env,code){
  const {results}=await env.DB.prepare(
    "SELECT o.id,o.order_series,o.order_number,o.created_at,o.purged_at,"+
    "json_extract(o.data,'$.promoterRate') AS order_rate,json_extract(o.data,'$.promoterBase') AS order_base,"+
    "json_extract(o.data,'$.subtotal') AS subtotal,json_extract(o.data,'$.discount') AS discount,"+
    "o.total,c.state,c.base,c.rate,c.commission,c.updated_at "+
    "FROM shop_orders o LEFT JOIN partner_commissions c ON c.order_id=o.id "+
    "WHERE o.status='received' AND json_extract(o.data,'$.promoter')=? "+
    "AND coalesce(json_extract(o.data,'$.demo'),0)=0 ORDER BY o.created_at DESC,o.id DESC"
  ).bind(code).all();
  return results.map(row=>({...row,reference:orderReference(row),state:row.state||'pending'}));
}
async function partnerEndpoint(request,env){
  const {pathname,origin}=new URL(request.url);
  if(request.headers.has('origin')&&request.headers.get('origin')!==origin)return error('Sursă nepermisă.',403);
  if(!await allowed(request,env))return error('Acces de administrator necesar.',401);
  const [route,rawCode]=pathname.split('/').slice(4);
  const method=request.method;
  if(route==='profil'){
    if(method==='GET')return json(await partnerSettings(env));
    if(method!=='PUT')return error('Metodă nepermisă.',405);
    const data=await parse(request), profile=fiscalFields(data,partnerFirmFields);
    const series=shopText(data?.series,16).toUpperCase(), next=data?.next;
    if(!fiscalSeries.test(series)||!Number.isInteger(next)||next<1||next>99999999)return error('Verifică seria și numărul de pornire.',400);
    for(const field of ['header','stamp']){
      const id=data?.[field]||'';
      if(id&&!await partnerAssetExists(env,id))return error('Imaginea nu este disponibilă.',400);
      profile[field]=id;
    }
    await env.DB.prepare('INSERT INTO partner_contract_settings(id,value) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value')
      .bind(JSON.stringify({...profile,series,next})).run();
    return json({ok:true});
  }
  if(!route){
    if(method==='GET'){
      const {results}=await env.DB.prepare('SELECT * FROM shop_partners WHERE removed_at IS NULL ORDER BY name,code').all();
      const registered=new Set((await env.DB.prepare('SELECT code FROM shop_partners').all()).results.map(item=>item.code));
      const legacy=[...promoterCodes((await shopSettings(env)).promoters)].filter(code=>!registered.has(code));
      return json({partners:results.map(p=>({...p,details:JSON.parse(p.details)})),legacy});
    }
    if(!['POST','PUT'].includes(method))return error('Metodă nepermisă.',405);
    const data=await parse(request), code=shopCode(data?.code), name=shopText(data?.name,120),rate=data?.rate;
    if(!validShopCode(code)||name.length<2||!Number.isInteger(rate)||rate<1||rate>100)return error('Verifică numele, codul și procentul de comision.',400);
    const fields=fiscalFields(data,partnerFields);
    if(method==='POST'){
      const result=await env.DB.prepare('INSERT INTO shop_partners(code,name,rate,details) VALUES(?,?,?,?) ON CONFLICT(code) DO NOTHING')
        .bind(code,name,rate,JSON.stringify(fields)).run();
      return result.meta.changes?json({code},201):error('Codul este deja înregistrat.',409);
    }
    const result=await env.DB.prepare('UPDATE shop_partners SET name=?,rate=?,details=?,active=? WHERE code=? AND archived_at IS NULL')
      .bind(name,rate,JSON.stringify(fields),Number(data.active!==false),code).run();
    return result.meta.changes?json({code}):error('Promotorul nu există.',404);
  }
  const code=shopCode(rawCode);
  if(!validShopCode(code))return error('Cod invalid.',400);
  const row=await env.DB.prepare('SELECT * FROM shop_partners WHERE code=?').bind(code).first();
  if(!row)return error('Promotorul nu există.',404);
  if(route==='stare'&&method==='DELETE'){
    if(!row.archived_at)return error('Arhivează promotorul înainte de ștergere.',409);
    const at=new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE shop_partners SET removed_at=? WHERE code=? AND archived_at IS NOT NULL AND removed_at IS NULL').bind(at,code),
      env.DB.prepare('INSERT INTO partner_history(id,code,subject,action,created_at) SELECT ?,?,?,?,? WHERE changes()>0')
        .bind(crypto.randomUUID(),code,'promotor','removed',at)
    ]);
    return json({ok:true});
  }
  if(route==='istoric'&&method==='GET'){
    const {results}=await env.DB.prepare('SELECT * FROM partner_history WHERE code=? ORDER BY created_at DESC').bind(code).all();
    return json({rows:results});
  }
  if(route==='stare'&&method==='PATCH'){
    const data=await parse(request);
    const updates={
      suspend:"active=0",reactivate:"active=1",archive:"active=0,archived_at=?",
      suspendCode:"code_state='suspended'",reactivateCode:"code_state='active'",cancelCode:"code_state='cancelled'"
    };
    const action=data?.action;
    if(!Object.hasOwn(updates,action))return error('Acțiune necunoscută.',400);
    if(row.archived_at || (action==='reactivateCode'||action==='suspendCode')&&row.code_state==='cancelled')return error('Această stare este definitivă.',409);
    const at=new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE shop_partners SET '+updates[action]+' WHERE code=? AND archived_at IS NULL')
        .bind(...(action==='archive'?[at,code]:[code])),
      partnerHistory(env,code,'promotor',action,at)
    ]);
    return json({ok:true});
  }
  if(route==='vanzari'){
    if(method==='GET')return json({rows:await partnerSales(env,code)});
    if(method!=='PATCH')return error('Metodă nepermisă.',405);
    const data=await parse(request);
    if(!SHOP_ID.test(data?.id||'')||!['confirmed','paid','excluded'].includes(data?.state))return error('Verifică starea comisionului.',400);
    const sale=(await partnerSales(env,code)).find(order=>order.id===data.id);
    if(!sale)return error('Comanda nu este disponibilă pentru acest promotor.',404);
    if(sale.state==='paid')return error('Comisionul a fost deja marcat ca plătit.',409);
    if(data.state==='paid'){
      const result=await env.DB.prepare("UPDATE partner_commissions SET state='paid',updated_at=? WHERE order_id=? AND code=? AND state='confirmed'")
        .bind(new Date().toISOString(),data.id,code).run();
      return result.meta.changes?json({ok:true}):error('Confirmă întâi încasarea de la client.',409);
    }
    const rate=sale.order_rate??sale.rate??row.rate;
    const known=sale.order_base??(sale.subtotal===null?null:Math.max(0,sale.subtotal-(sale.discount||0)));
    const base=data.base??sale.base??(sale.total===null?null:known);
    if(data.state==='confirmed'&&(!Number.isSafeInteger(base)||base<0||base>1000000000))return error('Introdu baza încasată pentru calculul comisionului.',400);
    const amount=Number.isSafeInteger(base)&&base>=0?base:0;
    const result=await env.DB.prepare(
      'INSERT INTO partner_commissions(order_id,code,state,base,rate,commission,updated_at) VALUES(?,?,?,?,?,?,?) '+
      "ON CONFLICT(order_id) DO UPDATE SET state=excluded.state,base=excluded.base,rate=excluded.rate,commission=excluded.commission,updated_at=excluded.updated_at WHERE partner_commissions.state<>'paid'"
    ).bind(data.id,code,data.state,amount,rate,data.state==='excluded'?0:partnerCommission(amount,rate),new Date().toISOString()).run();
    return result.meta.changes?json({ok:true}):error('Starea comisionului s-a schimbat.',409);
  }
  if(route==='contracte'){
    if(method==='GET'){
      const {results}=await env.DB.prepare('SELECT * FROM partner_contracts WHERE code=? ORDER BY issued_at DESC,id DESC').bind(code).all();
      return json({rows:results.map(contractRow)});
    }
    if(method==='PUT'){
      const data=await parse(request,40000);
      if(!SHOP_ID.test(data?.id||'')||row.archived_at)return error('Contract indisponibil.',409);
      const old=await env.DB.prepare('SELECT * FROM partner_contracts WHERE id=? AND code=?').bind(data.id,code).first();
      if(!old||['ending','terminated','cancelled'].includes(old.state))return error('Contract închis sau în curs de încetare.',409);
      const prior=JSON.parse(old.value);
      if((prior.revision||0)!==data.revision)return error('Reîncarcă versiunea curentă.',409);
      const pfa={...await partnerSettings(env),...fiscalFields(data.pfa,partnerFirmFields)};
      const partner={code,...fiscalFields(data.partner,{...partnerFields,name:120}),rate:data.partner?.rate};
      const series=shopText(data.series,16).toUpperCase(),number=data.manual;
      if(!fiscalSeries.test(series)||!Number.isInteger(number)||number<1||number>99999999||
        !partner.name||!Number.isInteger(partner.rate)||partner.rate<1||partner.rate>100)return error('Verifică seria, numărul, numele și procentul.',400);
      const value=partnerContractTerms(data,pfa,partner);
      if(!value)return error('Verifică părțile, datele și termenul de plată.',400);
      if(value.signature&&(value.signature===prior.signature||!await partnerAssetExists(env,value.signature)))return error('Este necesară o semnătură nouă sau lasă câmpul liber.',400);
      if(data.previous){
        if(data.previous===data.id||!await env.DB.prepare('SELECT id FROM partner_contracts WHERE id=? AND code=?').bind(data.previous,code).first())return error('Contract asociat invalid.',400);
        value.previous=data.previous;
      }
      value.revision=data.revision+1;
      value.version=prior.version||2;
      if(data.articles){
        if(!Array.isArray(data.articles)||data.articles.length>8||data.articles.some(a=>!Array.isArray(a)||a.length!==2||a.some(t=>typeof t!=='string'||!t.trim()||t.length>4000)))return error('Articole invalide.',400);
        value.articles=data.articles;
      }
      const [result]=await env.DB.batch([
        env.DB.prepare('UPDATE OR IGNORE partner_contracts SET series=?,number=?,value=? WHERE id=? AND code=? AND state=? AND value=?')
          .bind(series,number,JSON.stringify(value),data.id,code,old.state,old.value),
        env.DB.prepare("INSERT INTO partner_history(id,code,subject,action,created_at) SELECT ?,?,?,'edited',? WHERE changes()>0")
          .bind(crypto.randomUUID(),code,data.id,new Date().toISOString())
      ]);
      return result.meta.changes?json({series,number}):error('Număr deja folosit sau contract modificat. Reîncarcă lista.',409);
    }
    if(method==='PATCH'){
      const data=await parse(request), state=data?.state;
      if(!SHOP_ID.test(data?.id||'')||!['pending','active','suspended','cancelled'].includes(state))return error('Stare contractuală invalidă.',400);
      const old=await env.DB.prepare('SELECT * FROM partner_contracts WHERE code=? AND id=?').bind(code,data.id).first();
      if(!old||['cancelled','ending','terminated'].includes(old.state))return error('Contractul nu poate fi modificat.',409);
      const at=new Date().toISOString();
      const [result]=await env.DB.batch([
        env.DB.prepare('UPDATE partner_contracts SET state=? WHERE code=? AND id=? AND state=?').bind(state,code,data.id,old.state),
        env.DB.prepare('INSERT INTO partner_history(id,code,subject,action,created_at) SELECT ?,?,?,?,? WHERE changes()>0')
          .bind(crypto.randomUUID(),code,data.id,state,at)
      ]);
      return result.meta.changes?json({ok:true}):error('Starea s-a schimbat.',409);
    }
    if(method!=='POST')return error('Metodă nepermisă.',405);
    if(row.archived_at)return error('Promotor arhivat.',409);
    const data=await parse(request);
    const pfa=await partnerSettings(env);
    const partner={code,name:row.name,rate:row.rate,...JSON.parse(row.details)};
    const value=partnerContractTerms(data,pfa,partner);
    if(!value)return error('Completează datele părților, data, perioada și termenul de plată.',400);
    if(!SHOP_ID.test(data?.id||''))return error('Contract invalid.',400);
    if(value.signature&&!await partnerAssetExists(env,value.signature))return error('Semnătura nu este disponibilă.',400);
    const existing=await env.DB.prepare('SELECT * FROM partner_contracts WHERE id=? AND code=?').bind(data.id,code).first();
    if(existing)return json({...existing,value:JSON.parse(existing.value)});
    const manual=data.manual??null;
    if(manual!==null&&(!Number.isInteger(manual)||manual<1||manual>99999999))return error('Număr de contract invalid.',400);
    if(data.previous){
      if(!SHOP_ID.test(data.previous)||!await env.DB.prepare('SELECT id FROM partner_contracts WHERE id=? AND code=?').bind(data.previous,code).first())return error('Contractul asociat nu este disponibil.',400);
      value.previous=data.previous;
    }
    const at=new Date().toISOString();
    const [result]=await env.DB.batch([env.DB.prepare(
      'INSERT INTO partner_contracts(id,code,series,number,issued_at,value) SELECT ?,?,?, '+
      'COALESCE(?,MAX(?,COALESCE((SELECT MAX(number)+1 FROM partner_contracts WHERE series=?),1))),?,? ON CONFLICT DO NOTHING'
    ).bind(data.id,code,pfa.series,manual,pfa.next,pfa.series,at,JSON.stringify(value)),
      env.DB.prepare('INSERT INTO partner_history(id,code,subject,action,created_at) SELECT ?,?,?,?,? WHERE changes()>0')
        .bind(crypto.randomUUID(),code,data.id,'created',at)]);
    const saved=await env.DB.prepare('SELECT * FROM partner_contracts WHERE id=? AND code=?').bind(data.id,code).first();
    if(!saved||!result.meta.changes&&saved.code!==code)return error('Acest număr este deja folosit.',409);
    return json(contractRow(saved),201);
  }
  return error('Pagină indisponibilă.',404);
}

function partnerContractTerms(data,pfa,partner){
  if(!pfa.name||!pfa.cif||!pfa.address||!partner.address)return null;
  const start=shopText(data?.start,10), date=shopText(data?.date,10), paymentDays=data?.paymentDays;
  const valid=value=>fiscalDate.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
  const duration=data?.duration||'custom';
  if(!valid(start)||!['custom','quarter','year','twoYears','indefinite'].includes(duration))return null;
  const end=duration==='custom'?shopText(data?.end,10):partnerEnd(start,duration);
  if(!valid(date)||(end&&(!valid(end)||end<start))||!Number.isInteger(paymentDays)||paymentDays<1||paymentDays>180)return null;
  return {version:2,pfa,partner,date,start,end,duration,paymentDays,channels:shopText(data.channels,350),
    obligations:shopText(data.obligations,1400),stamp:Boolean(data.stamp&&pfa.stamp),receiptAccepted:data.receiptAccepted===true&&!!data.signature,signature:shopText(data.signature,64)};
}

const terminationTitle='Cerere de încetare a contractului de promovare';
const terminationText='Solicit încetarea contractului de promovare identificat mai jos, prin acordul părților. Încetarea produce efecte după acceptarea și semnarea de către ambele părți. Obligațiile scadente și cele care supraviețuiesc încetării rămân aplicabile potrivit contractului.';
function partnerIdentity(request){
  const id=request.headers.get('oai-authenticated-user-id');
  const email=request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
  return id&&email?{id,email}:null;
}
function makeTerminationPdf(row,adminProof){
  const doc=JSON.parse(row.document), promoter=JSON.parse(row.promoter_signature), admin=JSON.parse(adminProof);
  const ascii=value=>String(value).normalize('NFD').replace(/\p{Mark}/gu,'').replace(/[^ -~]/g,' ');
  const pdfString=value=>ascii(value).replace(/[\\()]/g,ch=>'\\'+ch);
  function wrap(value){
    const lines=[];
    let current='';
    for(const word of ascii(value).split(/\s+/)){
      if(current&&(current+' '+word).length>82){lines.push(current);current='';}
      current+=(current?' ':'')+word;
    }
    return [...lines,current];
  }
  const lines=[
    'Cerere nr. '+doc.number,
    'Contract '+doc.contract+' din '+doc.contractDate,
    'Promotor: '+doc.partner,
    'Beneficiar: '+doc.company,
    '',
    ...wrap(doc.text),
    '',
    'Promotor | '+promoter.email, promoter.at+' (UTC)',
    '',
    'Administrator | '+admin.email, admin.at+' (UTC)',
    '',
    'Document finalizat prin semnatura electronica simpla.',
    'Amprenta SHA-256 a cererii:', row.document_hash
  ];
  const stream=['BT /F1 14 Tf 48 786 Td (AVATOR) Tj ET',
    'BT /F1 16 Tf 48 748 Td ('+pdfString(doc.title)+') Tj ET',
    'BT /F1 11 Tf 48 709 Td 19 TL',...lines.flatMap(line=>['('+pdfString(line)+') Tj','T*']),'ET',''].join('\n');
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'];
  let pdf='%PDF-1.4\n';
  const offsets=[0];
  for(const [index,object] of objects.entries()){
    offsets.push(pdf.length);
    pdf+=(index+1)+' 0 obj\n'+object+'\nendobj\n';
  }
  const crossReference=pdf.length;
  pdf+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(offset=>
    String(offset).padStart(10,'0')+' 00000 n \n').join('')+
    'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+crossReference+'\n%%EOF\n';
  return btoa(pdf);
}
function terminationRow(row){
  const {final_pdf,...metadata}=row;
  return {...metadata,archivedPdf:Boolean(final_pdf),document:JSON.parse(row.document),promoter_signature:JSON.parse(row.promoter_signature),admin_signature:JSON.parse(row.admin_signature)};
}
async function partnerPortal(request,env,admin=false){
  const {pathname,origin}=new URL(request.url);
  if(request.headers.has('origin')&&request.headers.get('origin')!==origin)return error('Sursă nepermisă.',403);
  const identity=partnerIdentity(request);
  if(admin?!await allowed(request,env):!identity)return error('Autentificare necesară.',401);
  let profile;
  if(!admin){
    const {results}=await env.DB.prepare("SELECT code,name,archived_at,account_id FROM shop_partners WHERE removed_at IS NULL AND (account_id=? OR (account_id IS NULL AND lower(json_extract(details,'$.email'))=?)) LIMIT 2")
      .bind(identity.id,identity.email).all();
    if(results.length!==1)return error('Contul nu este asociat unui promotor unic. Contactează AVATOR.',403);
    profile=results[0];
    if(!profile.account_id&&!profile.archived_at){
      const linked=await env.DB.prepare('UPDATE shop_partners SET account_id=? WHERE code=? AND (account_id IS NULL OR account_id=?)')
        .bind(identity.id,profile.code,identity.id).run();
      if(!linked.meta.changes)return error('Asocierea contului s-a schimbat.',409);
    }
    if(profile.archived_at&&!profile.account_id)return error('Cont indisponibil.',403);
  }
  const route=pathname.split('/').filter(Boolean).slice(admin?3:2);
  if(request.method==='GET'){
    if(route[0]==='pdf'&&route.length===2&&SHOP_ID.test(route[1])){
      const row=await env.DB.prepare("SELECT code,final_pdf FROM partner_termination WHERE id=? AND state='complete'").bind(route[1]).first();
      if(!row?.final_pdf||(!admin&&row.code!==profile.code))return error('PDF indisponibil.',404);
      const bytes=Uint8Array.from(atob(row.final_pdf),char=>char.charCodeAt(0));
      return new Response(bytes,{headers:{'content-type':'application/pdf','content-disposition':'attachment; filename="Cerere-incetare-'+route[1]+'.pdf"','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
    }
    if(admin){
      const code=shopCode(route[0]);
      const rows=code?await env.DB.prepare('SELECT * FROM partner_termination WHERE code=? ORDER BY created_at DESC').bind(code).all():
        await env.DB.prepare("SELECT * FROM partner_termination WHERE state<>'draft' ORDER BY created_at DESC LIMIT 100").all();
      return json({requests:rows.results.filter(row=>row.state!=='draft').map(terminationRow)});
    }
    if(route[0]==='imagine'&&fiscalImage.test(route[1]||'')&&route.length===2){
      const asset=route[1];
      const row=await env.DB.prepare("SELECT id FROM partner_contracts WHERE code=? AND (? IN (json_extract(value,'$.signature'),json_extract(value,'$.pfa.header'),json_extract(value,'$.pfa.stamp'))) LIMIT 1").bind(profile.code,asset).first();
      if(!row)return error('Imagine indisponibilă.',404);
      const object=await env.BUCKET.get('fiscal-brand/'+asset);
      if(!object)return error('Imagine indisponibilă.',404);
      return new Response(object.body,{headers:{'content-type':'image/png','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
    }
    if(route.length)return error('Pagină indisponibilă.',404);
    const [contracts,terminations]=await Promise.all([
      env.DB.prepare('SELECT * FROM partner_contracts WHERE code=? ORDER BY issued_at DESC,id DESC').bind(profile.code).all(),
      env.DB.prepare('SELECT * FROM partner_termination WHERE code=? ORDER BY created_at DESC').bind(profile.code).all()
    ]);
    return json({name:profile.name,archived:Boolean(profile.archived_at),contracts:contracts.results.map(contractRow),requests:terminations.results.map(terminationRow)});
  }
  const data=await parse(request);
  if(request.method==='POST'&&!admin&&!profile.archived_at){
    if(!SHOP_ID.test(data?.contract||''))return error('Contract invalid.',400);
    const row=await env.DB.prepare('SELECT * FROM partner_contracts WHERE id=? AND code=?').bind(data.contract,profile.code).first();
    if(!row||partnerContractState(row)!=='active')return error('Contractul nu este activ.',409);
    const value=JSON.parse(row.value), id=crypto.randomUUID(), at=new Date().toISOString();
    const document=JSON.stringify({number:id,title:terminationTitle,text:terminationText,contract:row.series+'-'+row.number,
      contractDate:value.date,partner:value.partner.name,company:value.pfa.name,createdAt:at});
    await env.DB.prepare("INSERT INTO partner_termination(id,code,contract_id,state,document,document_hash,created_at,updated_at) VALUES(?,?,?,'draft',?,?,?,?) ON CONFLICT DO NOTHING")
      .bind(id,profile.code,row.id,document,await shopHash(document),at,at).run();
    const draft=await env.DB.prepare("SELECT * FROM partner_termination WHERE contract_id=? AND state NOT IN ('rejected','complete')").bind(row.id).first();
    return draft?json(terminationRow(draft)):error('Nu s-a putut salva cererea.',409);
  }
  if(request.method!=='PATCH'||!SHOP_ID.test(data?.id||''))return error('Acțiune indisponibilă.',400);
  const row=await env.DB.prepare('SELECT * FROM partner_termination WHERE id=?').bind(data.id).first();
  if(!row||(admin?row.state==='draft':row.code!==profile.code))return error('Cerere indisponibilă.',404);
  const transitions=admin?{submitted:['review','rejected'],review:['approved','rejected'],approved:['complete','rejected']}:{draft:['submitted']};
  const next=data.state;
  if(!transitions[row.state]?.includes(next)||profile?.archived_at)return error('Starea cererii nu permite acțiunea.',409);
  const signing=['submitted','complete'].includes(next);
  if(signing&&(!identity||data.accepted!==true||data.hash!==row.document_hash))return error('Autentifică-te cu contul personal și confirmă documentul afișat.',403);
  if(next==='complete'&&identity.id===JSON.parse(row.promoter_signature)?.id)return error('Documentul trebuie semnat de cele două părți distincte.',409);
  const at=new Date().toISOString();
  const proof=signing?JSON.stringify({...identity,at,hash:row.document_hash,method:'authenticated-consent'}):null;
  const finalPdf=next==='complete'?makeTerminationPdf(row,proof):null;
  const actions=[
    env.DB.prepare("UPDATE partner_termination SET state=?,updated_at=?,promoter_signature=CASE WHEN ?='submitted' THEN ? ELSE promoter_signature END,admin_signature=CASE WHEN ?='complete' THEN ? ELSE admin_signature END,final_pdf=COALESCE(?,final_pdf) WHERE id=? AND state=? AND (?<>'submitted' OR EXISTS(SELECT 1 FROM partner_contracts WHERE id=? AND state='active'))")
      .bind(next,at,next,proof,next,proof,finalPdf,row.id,row.state,next,row.contract_id),
    env.DB.prepare('INSERT INTO partner_history(id,code,subject,action,created_at) SELECT ?,?,?,?,? WHERE changes()>0')
      .bind(crypto.randomUUID(),row.code,row.id,next,at)
  ];
  if(['submitted','complete','rejected'].includes(next)){
    const state={submitted:'ending',complete:'terminated',rejected:'active'}[next];
    const expected=next==='submitted'?'active':'ending';
    actions.push(env.DB.prepare('UPDATE partner_contracts SET state=? WHERE id=? AND state=? AND EXISTS(SELECT 1 FROM partner_termination WHERE id=? AND state=? AND updated_at=?)')
      .bind(state,row.contract_id,expected,row.id,next,at));
  }
  const [result]=await env.DB.batch(actions);
  return result.meta.changes?json({ok:true}):error('Cererea a fost deja actualizată.',409);
}

const orderEmailMax=8*1024*1024;
const emailAddress=/^[^\s@<>(),;]+@[^\s@<>(),;]+\.[^\s@<>(),;]+$/;

async function orderEmail(request,env,row){
  const contact=JSON.parse(row.data).contact;
  const to=shopText(contact?.email,150);
  const configured=Boolean(env.AVATOR_RESEND_API_KEY&&env.AVATOR_MAIL_FROM);
  if(request.method==='GET'){
    const {results}=await env.DB.prepare(
      "SELECT id,kind,series,number,date,value FROM fiscal_documents WHERE order_id=? AND status='issued' ORDER BY date DESC,number DESC"
    ).bind(row.id).all();
    return json({to,configured,documents:results.map(doc=>({...doc,status:'issued',value:doc.kind==='invoice'?fiscalOrderValue(JSON.parse(doc.value),JSON.parse(row.data),false):JSON.parse(doc.value)}))});
  }
  if(request.method!=='POST')return error('Metodă nepermisă.',405);
  if(!configured)return error('Expedierea automată nu este configurată. Poți descărca mesajul cu PDF-urile atașate.',503);
  if(row.purge_started_at||row.purged_at)return error('Comanda este în curs de ștergere.',409);
  if(!emailAddress.test(to))return error('Comanda nu are o adresă de e-mail validă.',400);
  const data=await parse(request,Math.ceil(orderEmailMax*4/3)+16000);
  const id=data?.id;
  const subject=shopText(data?.subject,150);
  const message=shopText(data?.message,4000);
  if(!SHOP_ID.test(id||'')||!subject||/[\r\n]/.test(subject)||!message||
      !Array.isArray(data?.attachments)||!data.attachments.length||data.attachments.length>8) {
    return error('Completează subiectul, mesajul și selectează între 1 și 8 PDF-uri.',400);
  }
  const existing=await env.DB.prepare('SELECT provider_id FROM shop_order_emails WHERE id=? AND order_id=?').bind(id,row.id).first();
  if(existing)return json({sent:true,id:existing.provider_id});
  let bytes=0;
  const attachments=[];
  for(const entry of data.attachments){
    const filename=shopText(entry?.filename,130);
    const content=entry?.content;
    if(!/^[\p{L}\p{N}._ ()-]+\.pdf$/iu.test(filename)||typeof content!=='string'||
        !content.startsWith('JVBERi0')||!/^[A-Za-z0-9+/]+={0,2}$/.test(content)||content.length%4!==0){
      return error('Poți anexa doar fișiere PDF.',400);
    }
    bytes+=content.length/4*3-(content.endsWith('==')?2:content.endsWith('=')?1:0);
    if(bytes>orderEmailMax)return error('Totalul PDF-urilor trebuie să fie sub 8 MB.',413);
    attachments.push({filename,content,content_type:'application/pdf'});
  }
  let response;
  try {
    response=await fetch('https://api.resend.com/emails',{
      method:'POST',headers:{authorization:'Bearer '+env.AVATOR_RESEND_API_KEY,'content-type':'application/json','idempotency-key':'avator/'+row.id+'/'+id},
      body:JSON.stringify({from:env.AVATOR_MAIL_FROM,to:[to],subject,text:message,attachments})
    });
  } catch {
    return error('Nu am putut confirma expedierea. Poți reîncerca din același formular.',502);
  }
  const result=await response.json().catch(()=>null);
  if(!response.ok||typeof result?.id!=='string'||!result.id) {
    return error('Serviciul de e-mail nu a acceptat mesajul. Verifică expeditorul configurat și încearcă din nou.',502);
  }
  await env.DB.prepare('INSERT INTO shop_order_emails(id,order_id,provider_id,sent_at,attachment_count,recipient,subject,attachments) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING')
    .bind(id,row.id,result.id,new Date().toISOString(),attachments.length,to,subject,JSON.stringify(attachments.map(file=>file.filename))).run();
  return json({sent:true,id:result.id});
}

const money = cents => new Intl.NumberFormat('ro-RO', { style:'currency', currency:'RON' }).format(cents / 100);
const unit = (item, quantity, logo) => item.price === null ? null :
  ((item.discount && quantity > item.discount.over) ? item.discount.cents : item.price) +
  (logo ? item.logoExtra || 0 : 0);

const isSealModel = item => item.category === 'Plicuri cu sigiliu' && Boolean(item.image);

const packagingCodes = new Set(['AVT-194','AVT-195','AVT-196','AVT-197']);

function calculate(items, cart, delivery, packagingChoice = 'none', seal = false) {
  const lines = cart.map(line => {
    const item = items.find(row => row.code === line.code);
    if (!item) throw new Error('Un produs din coș nu mai este disponibil.');
    const price = unit(item, line.quantity, line.logo);
    const code = item.discount && line.quantity > item.discount.over ? item.discount.code : item.code;
    return { ...line, item, code, unit:price, subtotal:price === null ? null : price * line.quantity };
  });
  const physical = lines.some(line => !line.item.digital);
  const packagingQuantity = lines.reduce((quantity, line) => quantity +
    (line.item.digital || packagingCodes.has(line.item.code) ? 0 : line.quantity), 0);
  const packagingAvailable = packagingQuantity > 0 && !lines.some(line => packagingCodes.has(line.item.code));
  const packagingMode = packagingAvailable ? packagingChoice : 'none';
  const packagingSeal = packagingMode === 'premium' && seal;
  const packagingPrice = code => items.find(item => item.code === code).price;
  const packagingFee = packagingMode === 'classic' ? packagingQuantity * packagingPrice('AVT-194')
    : packagingMode === 'premium' ? packagingPrice('AVT-195') +
      packagingQuantity * (packagingPrice('AVT-196') + (packagingSeal ? packagingPrice('AVT-197') : 0))
    : 0;
  const packaging = { mode:packagingMode, seal:packagingSeal, fee:packagingFee };
  const shipping = !physical || delivery === 'pickup' ? 0 : delivery === 'courier' ? 3000 : null;
  const subtotal = lines.reduce((sum,line) => sum + (line.subtotal ?? 0),0);
  const total = shipping === null || lines.some(line => line.subtotal === null) ? null : subtotal + packagingFee + shipping;
  return { lines, physical, shipping, subtotal, total, packaging, packagingAvailable };
}

const shopCatalog = [{"code":"AVT-001","title":"Iubire și trandafiri","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-001.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-002","title":"Amintiri cu flori roz","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-002.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-003","title":"Inimă și satin","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-003.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-004","title":"Aniversare auriu-negru","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-004.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-005","title":"Lavandă și iubire","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-005.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-006","title":"Călătorii vintage","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-006.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-007","title":"Clipa noastră","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-007.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-008","title":"Panoramă · Teracotă","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-008.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Premium"},{"code":"AVT-009","title":"Colind la fereastră","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-009.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Crăciun"},{"code":"AVT-010","title":"Brad împodobit","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-010.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Crăciun"},{"code":"AVT-011","title":"Ninsoare de poveste","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-011.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Crăciun"},{"code":"AVT-012","title":"Ouă roșii și lumină","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-012.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Paște"},{"code":"AVT-013","title":"Coșul de Paște","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-013.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Paște"},{"code":"AVT-014","title":"Flori de primăvară","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-014.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Paște"},{"code":"AVT-015","title":"Lună de octombrie","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-015.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Halloween"},{"code":"AVT-016","title":"Sub cerul nopții","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-016.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Halloween"},{"code":"AVT-017","title":"Amintiri de octombrie","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-017.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Halloween"},{"code":"AVT-018","title":"Zi de hram","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-018.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Bisericești"},{"code":"AVT-019","title":"În tihna mănăstirii","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-019.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Bisericești"},{"code":"AVT-020","title":"Sărbătoare în parohie","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-020.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Bisericești"},{"code":"AVT-021","title":"Aripi de lumină","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-021.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez"},{"code":"AVT-022","title":"Prima sărbătoare","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-022.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez"},{"code":"AVT-023","title":"O zi binecuvântată","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-023.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez"},{"code":"AVT-024","title":"Sub cunună","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-024.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Cununii"},{"code":"AVT-025","title":"Nuntă de seară","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-025.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Cununii"},{"code":"AVT-026","title":"Povestea cununiei","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-026.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Cununii"},{"code":"AVT-027","title":"Aniversare de aur","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-027.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Zile de naștere"},{"code":"AVT-028","title":"O zi despre tine","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-028.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Zile de naștere"},{"code":"AVT-029","title":"Petrecere cu prietenii","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-029.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Zile de naștere"},{"code":"AVT-030","title":"Pentru sărbătorit","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-030.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Onomastici"},{"code":"AVT-031","title":"Sfântul ocrotitor","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-031.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Onomastici"},{"code":"AVT-032","title":"Gânduri de onomastică","category":"15 × 10 cm","price":3000,"tariff":"30 lei","image":"assets/shop/AVT-032.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Onomastici"},{"code":"AVT-033","title":"Trandafiri roz","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-033.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție festivă"},{"code":"AVT-034","title":"Cununie în grădină","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-034.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție festivă"},{"code":"AVT-035","title":"Liliac aniversar","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-035.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție festivă"},{"code":"AVT-036","title":"Paște cu panglici","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-036.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Sărbători și aniversări"},{"code":"AVT-037","title":"Aniversare florală","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-037.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Sărbători și aniversări"},{"code":"AVT-038","title":"Halloween cu felinare","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-038.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Sărbători și aniversări"},{"code":"AVT-039","title":"Amintiri în vișiniu","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-039.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Scrapbook clasic"},{"code":"AVT-040","title":"Toamnă în arămiu","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-040.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Scrapbook clasic"},{"code":"AVT-041","title":"Jurnal de călătorie","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-041.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Scrapbook clasic"},{"code":"AVT-042","title":"Paște cu flori","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-042.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție AVATOR"},{"code":"AVT-043","title":"Amintire de la biserică","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-043.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție AVATOR"},{"code":"AVT-044","title":"Sărbătoare la lumina lumânărilor","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-044.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție AVATOR"},{"code":"AVT-045","title":"Noapte cu zăpadă","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-045.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Crăciun luxos"},{"code":"AVT-046","title":"Crăciun la cabană","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-046.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Crăciun luxos"},{"code":"AVT-047","title":"Crăciun în șampanie","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-047.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Crăciun luxos"},{"code":"AVT-048","title":"Scrisoare de la mare","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-048.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri luxoase"},{"code":"AVT-049","title":"Amintiri în crem","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-049.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri luxoase"},{"code":"AVT-050","title":"Două inimi","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-050.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri luxoase"},{"code":"AVT-051","title":"Botez cu ursuleți","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-051.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununii luxoase"},{"code":"AVT-052","title":"Cununie printre flori","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-052.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununii luxoase"},{"code":"AVT-053","title":"Cununie în cupru","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-053.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununii luxoase"},{"code":"AVT-054","title":"Paște în familie","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-054.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Paște în rame aurii"},{"code":"AVT-055","title":"Paște cu narcise","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-055.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Paște în rame aurii"},{"code":"AVT-056","title":"Paște în purpură și aur","category":"15 × 10 cm","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-056.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Paște în rame aurii"},{"code":"AVT-057","title":"Poveste de dragoste","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-057.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-058","title":"Amintiri de familie","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-058.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-059","title":"Cele mai frumoase clipe","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-059.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-060","title":"Momente speciale","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-060.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-061","title":"Cu dragoste","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-061.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-062","title":"Cu cei dragi","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-062.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-063","title":"Amintiri minimaliste","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-063.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-064","title":"Clipa noastră","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-064.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-065","title":"Romantic cu trandafiri","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-065.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-066","title":"Dragostea noastră","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-066.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-067","title":"Floral cu crini","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-067.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-068","title":"Aniversare festivă","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-068.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-069","title":"Inimă și trandafiri","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-069.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-070","title":"Călătorii și povești","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-070.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-071","title":"Aniversare regală","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-071.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-072","title":"Dragoste regală","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-072.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-073","title":"Eleganță romantică","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-073.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-074","title":"Jurnal de călătorie","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-074.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-075","title":"Iubirea devine amintire","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-075.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-076","title":"Amintiri în inimă","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-076.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-077","title":"Viața e o călătorie","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-077.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-078","title":"Un nou început","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-078.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecția originală"},{"code":"AVT-079","title":"Editorial · Lumina","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-079.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Premium"},{"code":"AVT-080","title":"Botanic · Verde salvie","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-080.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Premium"},{"code":"AVT-081","title":"Nocturn · Negru și auriu","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-081.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Premium"},{"code":"AVT-082","title":"Noapte de Crăciun","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-082.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Crăciun"},{"code":"AVT-083","title":"Iarnă cu sclipiri","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-083.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Crăciun"},{"code":"AVT-084","title":"Amintiri sub brad","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-084.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Crăciun"},{"code":"AVT-085","title":"Bucuria Învierii","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-085.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Paște"},{"code":"AVT-086","title":"Primăvară în familie","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-086.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Paște"},{"code":"AVT-087","title":"Duminică de Paște","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-087.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Paște"},{"code":"AVT-088","title":"Noaptea dovlecilor","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-088.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Halloween"},{"code":"AVT-089","title":"Petrecerea de Halloween","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-089.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Halloween"},{"code":"AVT-090","title":"Dovleci și costume","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-090.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Halloween"},{"code":"AVT-091","title":"La ceas de sărbătoare","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-091.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Bisericești"},{"code":"AVT-092","title":"Lumina credinței","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-092.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Bisericești"},{"code":"AVT-093","title":"Amintiri din pelerinaj","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-093.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Bisericești"},{"code":"AVT-094","title":"Ziua botezului","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-094.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Botez"},{"code":"AVT-095","title":"Bun venit, micuțule","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-095.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Botez"},{"code":"AVT-096","title":"Botez cu flori","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-096.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Botez"},{"code":"AVT-097","title":"Ziua cununiei","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-097.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Cununii"},{"code":"AVT-098","title":"Împreună pentru totdeauna","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-098.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Cununii"},{"code":"AVT-099","title":"Jurăminte și flori","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-099.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Cununii"},{"code":"AVT-100","title":"La mulți ani!","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-100.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Zile de naștere"},{"code":"AVT-101","title":"Tort și confetti","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-101.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Zile de naștere"},{"code":"AVT-102","title":"Amintiri de aniversare","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-102.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Zile de naștere"},{"code":"AVT-103","title":"La mulți ani de ziua numelui!","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-103.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Onomastici"},{"code":"AVT-104","title":"Cu drag, de ziua numelui","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-104.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Onomastici"},{"code":"AVT-105","title":"Numele tău, sărbătoarea ta","category":"A4","price":6000,"tariff":"60 lei","image":"assets/shop/AVT-105.webp","detail":"Standard · Portret","collage":true,"digital":false,"appointment":false,"collection":"Onomastici"},{"code":"AVT-106","title":"Iarnă albastră","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-106.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție festivă"},{"code":"AVT-107","title":"Paște tradițional","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-107.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție festivă"},{"code":"AVT-108","title":"Halloween la lumina felinarului","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-108.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție festivă"},{"code":"AVT-109","title":"Aniversare în negru și aur","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-109.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Sărbători și aniversări"},{"code":"AVT-110","title":"Liliac regal","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-110.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Sărbători și aniversări"},{"code":"AVT-111","title":"Lună de Halloween","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-111.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Sărbători și aniversări"},{"code":"AVT-112","title":"Trandafiri și catifea","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-112.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Scrapbook clasic"},{"code":"AVT-113","title":"Sărbătoare în albastru și aur","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-113.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Scrapbook clasic"},{"code":"AVT-114","title":"Cununie în fildeș","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-114.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Scrapbook clasic"},{"code":"AVT-115","title":"Crăciun cu fundă roșie","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-115.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție AVATOR"},{"code":"AVT-116","title":"Botez în alb și auriu","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-116.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție AVATOR"},{"code":"AVT-117","title":"Cununie cu trandafiri roz","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-117.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Colecție AVATOR"},{"code":"AVT-118","title":"Brad și globuri aurii","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-118.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Crăciun luxos"},{"code":"AVT-119","title":"Zăpadă și ornamente","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-119.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Crăciun luxos"},{"code":"AVT-120","title":"Colind în vișiniu","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-120.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Crăciun luxos"},{"code":"AVT-121","title":"Album de familie","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-121.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Amintiri luxoase"},{"code":"AVT-122","title":"Poveste cu trandafiri roșii","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-122.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Amintiri luxoase"},{"code":"AVT-123","title":"Călătorie de epocă","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-123.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Amintiri luxoase"},{"code":"AVT-124","title":"Botez în bleu","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-124.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununii luxoase"},{"code":"AVT-125","title":"Botez cu crini","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-125.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununii luxoase"},{"code":"AVT-126","title":"Cununie în roz pudrat","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-126.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununii luxoase"},{"code":"AVT-127","title":"Paște în port popular","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-127.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Paște în rame aurii"},{"code":"AVT-128","title":"Paște cu lalele","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-128.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Paște în rame aurii"},{"code":"AVT-129","title":"Lumina Învierii","category":"A4","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-129.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false,"collection":"Paște în rame aurii"},{"code":"AVT-130","title":"Botez în fildeș","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-130.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununie"},{"code":"AVT-131","title":"Botez roz","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-131.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununie"},{"code":"AVT-132","title":"Cununie cu trandafiri","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-132.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununie"},{"code":"AVT-133","title":"Cununie de toamnă","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-133.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Botez și cununie"},{"code":"AVT-134","title":"Paște românesc","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-134.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Primăvară românească"},{"code":"AVT-135","title":"Narcise de primăvară","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-135.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Primăvară românească"},{"code":"AVT-136","title":"Sărbătoare în albastru regal","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-136.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Primăvară românească"},{"code":"AVT-137","title":"Crini de Paște","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-137.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Primăvară românească"},{"code":"AVT-138","title":"Amintiri în sepia","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-138.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri și călătorii"},{"code":"AVT-139","title":"Trandafiri roșii","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-139.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri și călătorii"},{"code":"AVT-140","title":"Jurnal de aventuri","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-140.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri și călătorii"},{"code":"AVT-141","title":"Amintiri de la mare","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-141.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Amintiri și călătorii"},{"code":"AVT-142","title":"Gală în negru și aur","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-142.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Aniversări tematice"},{"code":"AVT-143","title":"Aniversare cu liliac","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-143.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Aniversări tematice"},{"code":"AVT-144","title":"Tort și confetti","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-144.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Aniversări tematice"},{"code":"AVT-145","title":"Seară de Halloween","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-145.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Aniversări tematice"},{"code":"AVT-146","title":"Crăciun în smarald","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-146.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Iarnă și Crăciun"},{"code":"AVT-147","title":"Iarnă argintie","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-147.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Iarnă și Crăciun"},{"code":"AVT-148","title":"Crăciun în rubiniu","category":"18 × 13 cm","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-148.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Iarnă și Crăciun"},{"code":"AVT-149","title":"Iarnă la lumina felinarelor","category":"18 × 13 cm","price":4000,"tariff":"40 lei","image":"assets/shop/AVT-149.webp","detail":"Standard · Peisaj","collage":true,"digital":false,"appointment":false,"collection":"Iarnă și Crăciun"},{"code":"AVT-150","title":"Set de 6 fotografii tip buletin / carnet","category":"Fotografii pentru acte","price":2000,"tariff":"20 lei / set","image":"assets/shop/AVT-150.webp","detail":"6 fotografii · 3 × 4 cm","collage":false,"digital":false,"appointment":false,"collection":"Carnet / legitimație"},{"code":"AVT-151","title":"Set de 8 fotografii pentru legitimație","category":"Fotografii pentru acte","price":null,"tariff":"Preț la cerere","image":"assets/shop/AVT-151.webp","detail":"8 fotografii · 3 × 4 cm","collage":false,"digital":false,"appointment":false,"collection":"Carnet / legitimație"},{"code":"AVT-152","title":"Print foto 15 × 10 cm","category":"Print și fotografie","price":350,"tariff":"3,50 lei / buc.","image":"assets/shop/AVT-152.webp","detail":"Pentru 1–20 de fotografii.","collage":false,"digital":false,"appointment":false,"discount":{"over":20,"cents":300,"code":"AVT-153"}},{"code":"AVT-154","title":"Print foto A4","category":"Print și fotografie","price":3500,"tariff":"35 lei / buc.","image":"assets/shop/AVT-154.webp","detail":"Pentru 1–15 fotografii.","collage":false,"digital":false,"appointment":false,"discount":{"over":15,"cents":3000,"code":"AVT-155"}},{"code":"AVT-164","title":"Trandafiri de fildeș","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-164.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-165","title":"Eucalipt și salvie","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-165.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-166","title":"Lavandă de Provence","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-166.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-167","title":"Cunună de măslin","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-167.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-168","title":"Magnolie roz pudrat","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-168.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-169","title":"Rozmarin și in","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-169.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-170","title":"Art Deco auriu","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-170.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-171","title":"Smarald imperial","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-171.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-172","title":"Albastru regal","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-172.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-173","title":"Monogramă de epocă","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-173.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-174","title":"Rubin și șampanie","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-174.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-175","title":"Argint nocturn","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-175.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-176","title":"Amurg cu stele","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-176.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-177","title":"Valuri de porțelan","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-177.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-178","title":"Scoici și nisip","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-178.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-179","title":"Frunze de toamnă","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-179.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-180","title":"Flori de cireș","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-180.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-181","title":"Crini de lumină","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-181.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-182","title":"Crenguțe de iarnă","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-182.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-183","title":"Holly festiv","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-183.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-184","title":"Volute de cupru","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-184.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-185","title":"Dantelă liliachie","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-185.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-186","title":"Geometrie de fildeș","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-186.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-187","title":"Inimă discretă","category":"Scrisori","price":2000,"tariff":"20 lei","image":"assets/shop/AVT-187.webp","detail":"A4 · 21 × 29,7 cm","collage":false,"digital":false,"appointment":false},{"code":"AVT-188","title":"Plic cu sigiliu – Lalea","category":"Plicuri cu sigiliu","price":1000,"tariff":"10 lei / buc.","image":"assets/shop/AVT-188.webp","detail":"Plic alb simplu · sigiliu din ceară","collage":false,"digital":false,"appointment":false},{"code":"AVT-189","title":"Plic cu sigiliu – Trandafir","category":"Plicuri cu sigiliu","price":1000,"tariff":"10 lei / buc.","image":"assets/shop/AVT-189.webp","detail":"Plic alb simplu · sigiliu din ceară","collage":false,"digital":false,"appointment":false},{"code":"AVT-190","title":"Plic cu sigiliu – Trei inimioare","category":"Plicuri cu sigiliu","price":1000,"tariff":"10 lei / buc.","image":"assets/shop/AVT-190.webp","detail":"Plic alb simplu · sigiliu din ceară","collage":false,"digital":false,"appointment":false},{"code":"AVT-191","title":"Plic cu sigiliu – Floare cu cinci petale","category":"Plicuri cu sigiliu","price":1000,"tariff":"10 lei / buc.","image":"assets/shop/AVT-191.webp","detail":"Plic alb simplu · sigiliu din ceară","collage":false,"digital":false,"appointment":false},{"code":"AVT-192","title":"Plic cu sigiliu – Ramură cu flori","category":"Plicuri cu sigiliu","price":1000,"tariff":"10 lei / buc.","image":"assets/shop/AVT-192.webp","detail":"Plic alb simplu · sigiliu din ceară","collage":false,"digital":false,"appointment":false},{"code":"AVT-193","title":"Plic cu sigiliu – Ramură decorativă","category":"Plicuri cu sigiliu","price":1000,"tariff":"10 lei / buc.","image":"assets/shop/AVT-193.webp","detail":"Plic alb simplu · sigiliu din ceară","collage":false,"digital":false,"appointment":false},{"code":"AVT-194","title":"Împachetare clasică","category":"Împachetare","price":200,"tariff":"2 lei","image":"assets/shop/AVT-194.webp","detail":"Produsul este pus într-un plic branduit cu sigla AVATOR.","collage":false,"digital":false,"appointment":false},{"code":"AVT-195","title":"Împachetare premium · design grafic pentru plic","category":"Împachetare","price":2500,"tariff":"25 lei / design","image":"","detail":"Realizarea graficii personalizate pentru plic.","collage":false,"digital":false,"appointment":false},{"code":"AVT-196","title":"Împachetare premium · imprimare pe plic AVATOR","category":"Împachetare","price":250,"tariff":"2,50 lei / buc.","image":"","detail":"Imprimarea designului pe plicul furnizat de AVATOR.","collage":false,"digital":false,"appointment":false},{"code":"AVT-197","title":"Împachetare premium · sigiliu opțional","category":"Împachetare","price":150,"tariff":"+1,50 lei / buc.","image":"","detail":"Alegi un model dintre AVT-188 și AVT-193.","collage":false,"digital":false,"appointment":false},{"code":"AVT-198","title":"Personalizare tricou","category":"Textile","price":7500,"tariff":"75 lei / articol","image":"assets/shop/AVT-198.webp","detail":"Articol textil furnizat de client.","collage":false,"digital":false,"appointment":false},{"code":"AVT-199","title":"Personalizare sacoșă","category":"Textile","price":7500,"tariff":"75 lei / articol","image":"assets/shop/AVT-199.webp","detail":"Articol textil furnizat de client.","collage":false,"digital":false,"appointment":false},{"code":"AVT-201","title":"Creare logo","category":"Servicii digitale","price":10000,"tariff":"100 lei","image":"assets/shop/AVT-201.webp","detail":"Logo personalizat, livrat în format PNG.","collage":false,"digital":true,"appointment":false},{"code":"AVT-202","title":"Creare antet pentru instituții","category":"Servicii digitale","price":10000,"tariff":"100 lei","image":"assets/shop/AVT-202.webp","detail":"Realizăm antetul instituției. Dacă dorești și crearea logo-ului, se adaugă 50 lei.","collage":false,"digital":true,"appointment":false,"logoExtra":5000},{"code":"AVT-203","title":"Editare fotografie","category":"Servicii digitale","price":1000,"tariff":"10 lei / fotografie","image":"assets/shop/AVT-203.webp","detail":"Editează o fotografie furnizată de tine.","collage":false,"digital":true,"appointment":false},{"code":"AVT-204","title":"Dezvoltare aplicații, software și pagini HTML","category":"Servicii digitale","price":null,"tariff":"Preț după consultație","image":"assets/shop/AVT-204.webp","detail":"Descrie pe site proiectul dorit. Revenim cu data și ora consultației. După discuție, îți comunicăm prețul proiectului.","collage":false,"digital":true,"appointment":true},{"code":"AVT-205","title":"Consultanță IT","category":"Servicii digitale","price":null,"tariff":"150 lei / oră","image":"assets/shop/AVT-205.webp","detail":"Descrie pe site problema pentru care dorești ajutor. Revenim cu data și ora propusă pentru consultație.","collage":false,"digital":true,"appointment":true},{"code":"AVT-206","title":"Invitație digitală personalizată","category":"Invitații digitale","price":5000,"tariff":"50 lei","detail":"Spune-ne ce eveniment pregătești, data și stilul dorit.","collage":false,"digital":true,"appointment":false},{"code":"AVT-207","title":"Grafică personalizată pentru invitații","category":"Invitații digitale","price":10000,"tariff":"100 lei / design","detail":"Grafică la cerere pentru nuntă, botez, cununie, aniversare sau alt eveniment.","collage":false,"digital":true,"appointment":false},{"code":"AVT-208","title":"1 Martie · Familia noastră","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-208.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-209","title":"1 Martie · Împreună","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-209.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-210","title":"1 Martie · Model 03","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-210.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-211","title":"1 Martie · Model 04","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-211.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-212","title":"1 Martie · Model 05","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-212.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-213","title":"1 Martie · Model 06","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-213.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-214","title":"1 Martie · Model 07","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-214.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-215","title":"1 Martie · Model 08","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-215.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-216","title":"1 Martie · Model 09","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-216.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-217","title":"1 Martie · Model 10","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-217.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-218","title":"1 Martie · Model 11","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-218.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-219","title":"1 Martie · Model 12","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-219.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-220","title":"1 Martie · Model 13","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-220.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-221","title":"1 Martie · Model 14","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-221.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-222","title":"1 Martie · Model 15","category":"A4","collection":"1 Martie · Mărțișor","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-222.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-223","title":"1 Martie · Model 01","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-223.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-224","title":"1 Martie · Model 02","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-224.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-225","title":"1 Martie · Model 03","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-225.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-226","title":"1 Martie · Model 04","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-226.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-227","title":"1 Martie · Model 05","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-227.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-228","title":"1 Martie · Model 06","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-228.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-229","title":"1 Martie · Model 07","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-229.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-230","title":"1 Martie · Model 08","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-230.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-231","title":"1 Martie · Model 09","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-231.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-232","title":"1 Martie · Model 10","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-232.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-233","title":"1 Martie · Model 11","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-233.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-234","title":"1 Martie · Model 12","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-234.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-235","title":"1 Martie · Model 13","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-235.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-236","title":"1 Martie · Model 14","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-236.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-237","title":"1 Martie · Model 15","category":"15 × 10 cm","collection":"1 Martie · Mărțișor","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-237.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-238","title":"1 Martie · Model 01","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-238.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-239","title":"1 Martie · Model 02","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-239.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-240","title":"1 Martie · Model 03","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-240.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-241","title":"1 Martie · Model 04","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-241.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-242","title":"1 Martie · Model 05","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-242.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-243","title":"1 Martie · Model 06","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-243.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-244","title":"1 Martie · Model 07","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-244.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-245","title":"1 Martie · Model 08","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-245.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-246","title":"1 Martie · Model 09","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-246.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-247","title":"1 Martie · Model 10","category":"18 × 13 cm","collection":"1 Martie · Mărțișor","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-247.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-248","title":"8 Martie · Familia noastră","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-248.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-249","title":"8 Martie · Împreună","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-249.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-250","title":"8 Martie · Model 03","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-250.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-251","title":"8 Martie · Model 04","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-251.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-252","title":"8 Martie · Model 05","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-252.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-253","title":"8 Martie · Model 06","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-253.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-254","title":"8 Martie · Model 07","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-254.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-255","title":"8 Martie · Model 08","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-255.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-256","title":"8 Martie · Model 09","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-256.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-257","title":"8 Martie · Model 10","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-257.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-258","title":"8 Martie · Model 11","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-258.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-259","title":"8 Martie · Model 12","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-259.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-260","title":"8 Martie · Model 13","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-260.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-261","title":"8 Martie · Model 14","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-261.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-262","title":"8 Martie · Model 15","category":"A4","collection":"8 Martie · Ziua Femeii","price":6500,"tariff":"65 lei","image":"assets/shop/AVT-262.webp","detail":"Premium · Portret","collage":true,"digital":false,"appointment":false},{"code":"AVT-263","title":"8 Martie · Model 01","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-263.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-264","title":"8 Martie · Model 02","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-264.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-265","title":"8 Martie · Model 03","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-265.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-266","title":"8 Martie · Model 04","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-266.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-267","title":"8 Martie · Model 05","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-267.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-268","title":"8 Martie · Model 06","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-268.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-269","title":"8 Martie · Model 07","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-269.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-270","title":"8 Martie · Model 08","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-270.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-271","title":"8 Martie · Model 09","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-271.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-272","title":"8 Martie · Model 10","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-272.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-273","title":"8 Martie · Model 11","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-273.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-274","title":"8 Martie · Model 12","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-274.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-275","title":"8 Martie · Model 13","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-275.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-276","title":"8 Martie · Model 14","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-276.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-277","title":"8 Martie · Model 15","category":"15 × 10 cm","collection":"8 Martie · Ziua Femeii","price":3500,"tariff":"35 lei","image":"assets/shop/AVT-277.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-278","title":"8 Martie · Model 01","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-278.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-279","title":"8 Martie · Model 02","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-279.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-280","title":"8 Martie · Model 03","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-280.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-281","title":"8 Martie · Model 04","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-281.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-282","title":"8 Martie · Model 05","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-282.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-283","title":"8 Martie · Model 06","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-283.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-284","title":"8 Martie · Model 07","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-284.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-285","title":"8 Martie · Model 08","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-285.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-286","title":"8 Martie · Model 09","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-286.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false},{"code":"AVT-287","title":"8 Martie · Model 10","category":"18 × 13 cm","collection":"8 Martie · Ziua Femeii","price":4500,"tariff":"45 lei","image":"assets/shop/AVT-287.webp","detail":"Premium · Peisaj","collage":true,"digital":false,"appointment":false}]
;
const DEFAULT_MAINTENANCE = 'Magazinul nostru este temporar închis pentru lucrări de mentenanță. Vă mulțumim pentru înțelegere și vă așteptăm în curând!';
const DEFAULT_ORDER_NOTICE = 'Momentan nu acceptăm comenzi online. Poți consulta în continuare produsele și serviciile AVATOR.';
const SHOP_SETTINGS = {
  closed: false, ordersPaused: false, maintenanceMessage: DEFAULT_MAINTENANCE, orderNotice: DEFAULT_ORDER_NOTICE,
  demo: false, holder: '', iban: '', whatsapp: '', merchant: '', registration: '', address: '',
  email: '', terms: '', privacy: '', returns: '', discounts: '', promoters: ''
};
const shopRequiredFields=['holder','iban','merchant','registration','address','email','terms','privacy','returns'];
const shopReady=settings=>shopRequiredFields.every(name=>shopText(settings[name],3000))&&
  /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(settings.iban)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email);
const shopCode = value => shopText(value, 32).toUpperCase();
const validShopCode = value => /^[A-Z0-9_-]{2,32}$/.test(value);
const discountCodes = value => new Map(value.split('\n').filter(Boolean).map(line => {
  const [code, percent] = line.split('=');
  return [shopCode(code), Number(percent)];
}));
const promoterCodes = value => new Set(value.split('\n').filter(Boolean).map(shopCode));

async function shopSettings(env) {
  const row = await env.DB.prepare("SELECT value FROM shop_settings WHERE id=1").first();
  return { ...SHOP_SETTINGS, ...(row ? JSON.parse(row.value) : {}) };
}

async function shopConfiguration(request, env) {
  const url = new URL(request.url);
  const admin = url.pathname.startsWith('/api/admin/magazin');
  if (request.headers.has('origin') && request.headers.get('origin') !== url.origin) return error('Sursă nepermisă.', 403);
  if (admin && !await allowed(request, env)) return error('Acces de administrator necesar.', 401);
  if (url.pathname.startsWith('/api/admin/magazin/files/')) {
    const [orderId, fileId, extra] = url.pathname.split('/').slice(5);
    if (request.method !== 'GET' || !SHOP_ID.test(orderId || '') || extra !== undefined) return error('Pagină indisponibilă.', 404);
    if (!fileId) {
      const { results } = await env.DB.prepare('SELECT file_id,kind,name,line_code,position FROM shop_order_files WHERE order_id=? ORDER BY COALESCE(position,2147483647),uploaded_at,rowid').bind(orderId).all();
      return json({ rows: results });
    }
    if (!SHOP_ID.test(fileId)) return error('Fișier indisponibil.', 404);
    const object = await env.BUCKET.get('shop/' + orderId + '/' + fileId);
    if (!object) return error('Fișier indisponibil.', 404);
    return new Response(object.body, { headers: { 'content-type': 'application/octet-stream',
      'content-disposition': 'attachment', 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' } });
  }
  if (url.pathname === '/api/shop/coduri' && request.method === 'POST') {
    const data = await parse(request);
    if (!data) return error('Coduri invalide.', 400);
    const settings = await shopSettings(env);
    const discount = shopCode(data.discount), promoter = shopCode(data.promoter);
    const {percent,amountCents=0,gift=false,productCodes=[],wholeOrder=!gift} = await resolvePromotion(env,settings,discount,shopText(data.email,150));
    if (discount && !percent && !amountCents) return error('Codul de reducere nu este disponibil pentru această comandă.', 400);
    if (!(await partnerCode(env,settings,promoter)).valid) return error('Codul de promotor nu este activ.', 400);
    return json({ percent, amountCents, gift, productCodes, wholeOrder });
  }
  if (url.pathname === '/api/admin/magazin/stare') {
    if (request.method !== 'PATCH') return error('Metodă nepermisă.',405);
    const data = await parse(request);
    const state = {};
    for (const name of ['closed','ordersPaused']) {
      if (typeof data?.[name] === 'boolean') state[name] = data[name];
    }
    for (const name of ['maintenanceMessage','orderNotice']) {
      if (typeof data?.[name] === 'string') state[name] = shopText(data[name],1000);
    }
    if (!Object.keys(state).length) return error('Stare invalidă.',400);
    await env.DB.prepare('INSERT INTO shop_settings(id,value) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET value=json_patch(shop_settings.value,excluded.value)')
      .bind(JSON.stringify(state)).run();
    const settings=await shopSettings(env);
    return json({...settings,ready:shopReady(settings)});
  }
  if (request.method === 'GET') {
    const settings = await shopSettings(env);
    if (admin) return json({...settings,ready:shopReady(settings)});
    const { demo, merchant, registration, address, email, terms, privacy, returns } = settings;
    return json({ demo, merchant, registration, address, email, terms, privacy, returns, ordersPaused:settings.ordersPaused, orderNotice:settings.orderNotice || DEFAULT_ORDER_NOTICE });
  }
  if (!admin || request.method !== 'PUT') return error('Metodă nepermisă.', 405);
  const data = await parse(request);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return error('Verifică setările magazinului.', 400);
  const next = Object.fromEntries(Object.keys(SHOP_SETTINGS).filter(k => !['demo','closed','ordersPaused','maintenanceMessage','orderNotice'].includes(k)).map(k => [
    k, shopText(data[k], ['terms', 'privacy', 'returns'].includes(k) ? 3000 : 500)
  ]));
  if (data.discounts===undefined || data.promoters===undefined) {
    const current=await shopSettings(env);
    if(data.discounts===undefined)next.discounts=current.discounts;
    if(data.promoters===undefined)next.promoters=current.promoters;
  }
  next.demo = false;
  next.iban = next.iban.replace(/\s/g, '').toUpperCase();
  next.whatsapp = next.whatsapp.replace(/[\s()+-]/g, '');
  if ((next.iban && !/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(next.iban)) ||
      (next.whatsapp && !/^[1-9]\d{8,14}$/.test(next.whatsapp)) ||
      (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email))) return error('Verifică IBAN-ul, numărul WhatsApp și e-mailul.', 400);
  const discounts = discountCodes(next.discounts);
  if ([...discounts].some(([code, percent]) => !validShopCode(code) || !Number.isInteger(percent) || percent < 1 || percent > 100) ||
      [...promoterCodes(next.promoters)].some(code => !validShopCode(code))) return error('Verifică lista codurilor.', 400);
  const saved=await env.DB.prepare(
    'INSERT INTO shop_settings(id,value) SELECT 1,? WHERE NOT EXISTS ('+
    'SELECT 1 FROM shop_gift_cards WHERE code IN (SELECT value FROM json_each(?))) '+
    'ON CONFLICT(id) DO UPDATE SET value=json_patch(shop_settings.value,excluded.value)'
  ).bind(JSON.stringify(next),JSON.stringify([...discounts.keys()])).run();
  if(!saved.meta.changes)return error('Un cod de reducere este deja rezervat unui card cadou.',409);
  return json({ ok: true });
}

const SHOP_ID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const SHOP_FILE_LIMIT = 12 * 1024 * 1024;
const shopText = (value, max) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const shopError = (message,status=400) => error(message,status);
const shopHash = async token => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,'0')).join('');

function shopPayment(settings, order) {
  const data = JSON.parse(order.data);
  const demo = data.demo === true;
  const iban = demo ? '' : settings.iban || String(settings.legacyIban || '');
  return { iban, holder: demo ? 'AVATOR (simulare)' : settings.holder || settings.legacyHolder,
    whatsapp: demo ? '' : settings.whatsapp, discount: data.discount || 0, demo,
    total:order.total, reference:orderReference(order) };
}

function shopSignature(bytes,kind) {
  const b = new Uint8Array(bytes);
  if (b[0]===255 && b[1]===216 && b[2]===255) return 'image/jpeg';
  if ([137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v)) return 'image/png';
  if (kind==='photo' && String.fromCharCode(...b.slice(0,4))==='RIFF' && String.fromCharCode(...b.slice(8,12))==='WEBP') return 'image/webp';
  if (kind==='proof' && String.fromCharCode(...b.slice(0,5))==='%PDF-') return 'application/pdf';
  return '';
}

async function shop(request,env,manual=false) {
  const url = new URL(request.url);
  if (request.headers.has('origin') && request.headers.get('origin')!==url.origin) return shopError('Sursă nepermisă.',403);
  const settings = { ...await shopSettings(env), legacyIban: env.AVATOR_SHOP_IBAN, legacyHolder: env.AVATOR_SHOP_BENEFICIARY };
  const route = url.pathname.split('/').slice(4);
  if (!route.length && request.method==='POST') {
    const data = await parse(request);
    if (!data || !SHOP_ID.test(data.id || '') || !SHOP_ID.test(data.token || '') ||
        !Array.isArray(data.cart) || !data.cart.length || data.cart.length>24) return shopError('Verifică produsele din coș.');
    if (!manual && data.accepted !== 'on') return shopError('Confirmă că ai citit termenii și politica de confidențialitate.');
    const contact = {
      name:shopText(data.name,100), email:shopText(data.email,150), phone:shopText(data.phone,30),
      county:shopText(data.county,80), city:shopText(data.city,100), address:shopText(data.address,240),
      postcode:shopText(data.postcode,12), notes:shopText(data.notes,1000), delivery:shopText(data.delivery,20)
    };
    if (contact.name.length < 2) return shopError('Introdu numele complet.');
    if ((!manual || contact.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) return shopError('Introdu o adresă de e-mail validă, de exemplu nume@exemplu.ro.');
    if ((!manual || contact.phone) && contact.phone.replace(/\D/g, '').length < 8) return shopError('Introdu un număr de telefon cu cel puțin 8 cifre.');
    const products = await storefrontProducts(env);
    const overrides = new Map();
    if (manual) {
      for (const row of data.cart) {
        if (row?.unitPrice == null) continue;
        if (!Number.isSafeInteger(row.unitPrice) || row.unitPrice<0 || row.unitPrice>1000000) return shopError('Preț unitar invalid.');
        overrides.set(row.code,row.unitPrice);
      }
    }
    const codes = new Set();
    const cart = [];
    for (const raw of data.cart) {
      const item = products.find(row=>row.code===raw?.code);
      if (!item || codes.has(item.code) || !Number.isInteger(raw.quantity) || raw.quantity<1 || raw.quantity>500) {
        return shopError('Cantitatea sau produsul din coș este invalid.');
      }
      const details=shopText(raw.details,500);
      if (item.code==='AVT-207' && !details) return shopError('Adaugă detaliile pentru grafica invitației.');
      if (item.appointment && !details) return shopError('Descrie proiectul sau problema pentru programare.');
      codes.add(item.code);
      cart.push({ code:item.code, quantity:raw.quantity, details, logo:Boolean(raw.logo && item.logoExtra) });
    }
    const packagingChoice=data.packaging ?? 'none';
    if (!['none','classic','premium'].includes(packagingChoice)) return shopError('Alege o opțiune de împachetare.');
    const pricing=calculate(products.map(item=>overrides.has(item.code)?{...item,price:overrides.get(item.code),discount:null}:item),cart,contact.delivery,packagingChoice,data.packagingSeal==='on');
    if (!pricing.packagingAvailable && packagingChoice!=='none') return shopError('Verifică opțiunea de împachetare pentru această comandă.');
    const packaging=pricing.packagingAvailable ? pricing.packaging : null;
    if (packaging?.mode==='premium') {
      packaging.design=shopText(data.packagingDesign,800);
      if (packaging.seal) {
        const model=products.find(item=>item.code===data.sealModel && isSealModel(item));
        if (!model) return shopError('Alege un model de sigiliu.');
        packaging.model={code:model.code,title:model.title.replace('Plic cu sigiliu – ','')};
      }
    }
    if (pricing.physical) {
      if (!['pickup','courier','local'].includes(contact.delivery)) return shopError('Alege metoda de livrare.');
      if (contact.delivery!=='pickup' && (!contact.county || !contact.city || contact.address.length<5 || !/^\d{6}$/.test(contact.postcode))) {
        return shopError('Completează adresa de livrare și codul poștal de 6 cifre.');
      }
      const city=contact.city.toLowerCase().replace(/[^a-z]/g,'');
      if (contact.delivery==='local' && !['drobetaturnuseverin','drobeta','turnuseverin'].includes(city)) {
        return shopError('Livrarea locală este disponibilă în Drobeta-Turnu Severin.');
      }
      if (contact.delivery==='courier' && ['drobetaturnuseverin','drobeta','turnuseverin'].includes(city)) {
        return shopError('Pentru Drobeta-Turnu Severin alege livrarea locală sau ridicarea.');
      }
    } else contact.delivery='digital';
    const tokenHash=await shopHash(data.token);
    const previous=await env.DB.prepare('SELECT token_hash FROM shop_orders WHERE id=?').bind(data.id).first();
    if(previous)return previous.token_hash===tokenHash?json({id:data.id},201):shopError('Referință indisponibilă.',409);
    if (!manual && (settings.closed || settings.ordersPaused)) return shopError(settings.orderNotice || DEFAULT_ORDER_NOTICE,503);
    const discountCode = shopCode(data.discount);
    if (discountCode && !contact.email) return shopError('Introdu e-mailul clientului pentru a folosi un cod de reducere.');
    const promoter = shopCode(data.promoter);
    const {percent,managed:discountManaged,gift:discountGift=false,amountCents=0,productCodes=[],wholeOrder=!discountGift,revision:giftRevision=0} = await resolvePromotion(env,settings,discountCode,contact.email);
    if (discountCode && !percent && !amountCents) return shopError('Codul de reducere nu este disponibil pentru această comandă.');
    const partner=await partnerCode(env,settings,promoter);
    if (!partner.valid) return shopError('Codul de promotor nu este activ.');
    const eligibleSubtotal=productCodes.length
      ? pricing.lines.filter(line=>productCodes.includes(line.item.code)).reduce((sum,line)=>sum+(line.subtotal??0),0)
      : pricing.subtotal;
    if(productCodes.length && !eligibleSubtotal) return shopError('Adaugă în coș cel puțin un produs eligibil cu preț stabilit pentru acest card cadou.');
    const productDiscount=amountCents ? Math.min(eligibleSubtotal,amountCents) : Math.round(eligibleSubtotal * percent / 100);
    const orderBase=pricing.subtotal+pricing.packaging.fee+(pricing.shipping??0);
    const discount=percent && wholeOrder ? Math.round(orderBase * percent / 100) : productDiscount;
    if (discountGift && !discount) return shopError('Cardul cadou necesită produse cu preț stabilit și o reducere de cel puțin un ban.');
    const total = pricing.total === null ? null : pricing.total - discount;
    const payload={ contact, source:manual?'manual':'store', items:pricing.lines.map(({item,...line})=>({...line,originalCode:item.code,title:item.title,collage:item.collage,appointment:item.appointment})),
      shipping:pricing.shipping, packaging, subtotal:pricing.subtotal, discount, discountCode, discountManaged, discountGift, giftRevision, discountPercent:percent, promoter, promoterRate:partner.rate, promoterBase:Math.max(0,pricing.subtotal-productDiscount), demo:settings.demo };
    await env.DB.prepare('INSERT INTO shop_orders (id,token_hash,data,total,created_at) VALUES (?,?,?,?,?) ON CONFLICT(id) DO NOTHING')
      .bind(data.id,tokenHash,JSON.stringify(payload),total,new Date().toISOString()).run();
    const row=await env.DB.prepare('SELECT token_hash FROM shop_orders WHERE id=?').bind(data.id).first();
    if (row?.token_hash!==tokenHash) return shopError('Referință indisponibilă.',409);
    return json({ id:data.id },201);
  }

  const [id,action] = route;
  const token=request.headers.get('x-avator-order-key') || '';
  if (!SHOP_ID.test(id||'') || !SHOP_ID.test(token)) return shopError('Comanda nu este disponibilă.',404);
  const order=await env.DB.prepare('SELECT * FROM shop_orders WHERE id=? AND id NOT IN (SELECT id FROM launch_excluded_requests)').bind(id).first();
  const hash=await shopHash(token);
  if (!order || order.purged_at) return shopError('Comanda nu este disponibilă.',404);
  if (action==='plata' && request.method==='GET' && order.status==='received' &&
      (order.token_hash===hash||order.share_hash===hash)) {
    const {iban,holder,total,reference}=shopPayment(settings,order);
    const proof=await env.DB.prepare("SELECT file_id FROM shop_order_files WHERE order_id=? AND kind='proof' LIMIT 1").bind(id).first();
    return json({
      iban:iban||'',holder:holder||'',total,reference,
      status:order.workflow_stage==='cancelled'?'cancelled':order.payment_stage||(proof?'proof_received':'unpaid')
    });
  }
  if (action==='documente' && request.method==='GET' && order.status==='received' && (order.token_hash===hash||order.share_hash===hash)) {
    await assignOrderNumbers(env,id,false);
    const numbered=await env.DB.prepare('SELECT * FROM shop_orders WHERE id=?').bind(id).first();
    if(numbered?.note_deleted)return shopError('Nota de comandă nu mai este disponibilă.',410);
    return json(customerOrderDocument(numbered,await getFiscalProfile(env)));
  }
  if (order.token_hash!==hash) return shopError('Comanda nu este disponibilă.',404);
  const data=JSON.parse(order.data);
  if (action==='status' && request.method==='GET' && order.status==='received') {
    const proof=await env.DB.prepare("SELECT file_id FROM shop_order_files WHERE order_id=? AND kind='proof' LIMIT 1").bind(id).first();
    return json({...shopPayment(settings,order), proof:Boolean(proof),
      whatsappItems:data.items.filter(line=>!line.collage && !line.appointment).map(line=>line.code) });
  }
  if (action==='complete' && request.method==='POST') {
    const {results}=await env.DB.prepare("SELECT DISTINCT line_code FROM shop_order_files WHERE order_id=? AND kind='photo'").bind(id).all();
    if (!(manual && data.source==='manual') && data.items.some(line=>line.collage && !results.some(file=>file.line_code===(line.originalCode || line.code)))) {
      return shopError('Încarcă fotografiile pentru fiecare colaj înainte de finalizare.');
    }
    const changed=await completePromotionOrder(env,id,data);
    if (!changed.meta.changes && order.status==='draft') {
      const current=await env.DB.prepare('SELECT status FROM shop_orders WHERE id=?').bind(id).first();
      if(current?.status!=='received') return shopError('Codul s-a modificat sau nu mai este disponibil. Verifică din nou reducerea înainte de finalizare.',409);
    }
    await assignOrderNumbers(env,id);
    const numbered=await env.DB.prepare('SELECT * FROM shop_orders WHERE id=?').bind(id).first();
    {
      const details=(data.demo ? '[SIMULARE]\n' : '')+(data.source==='manual'?'[COMANDĂ MANUALĂ]\n':'')+data.items.map(line=>line.code+' · '+line.title+' × '+line.quantity+(line.details?' — '+line.details:'')).join('\n');
      await env.DB.prepare("INSERT INTO avator_requests (id,item_key,kind,name,contact,quantity,details,created_at) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING")
        .bind(id,'Comandă '+legacyOrderReference(id),data.items.every(line=>line.appointment)?'appointment':'order',
          data.contact.name,data.contact.email||data.contact.phone, data.items.reduce((sum,line)=>sum+line.quantity,0),
          details+'\nTelefon: '+data.contact.phone+'\nLivrare: '+data.contact.delivery+' '+[data.contact.address,data.contact.city,data.contact.county,data.contact.postcode].filter(Boolean).join(', ')+
          (data.packaging?'\nÎmpachetare: '+({none:'Fără împachetare',classic:'Clasică',premium:'Premium'}[data.packaging.mode])+
            (data.packaging.seal?' cu sigiliu':'')+' · '+money(data.packaging.fee)+
            (data.packaging.design?'\nDesign plic: '+data.packaging.design:'')+
            (data.packaging.model?'\nModel sigiliu: '+data.packaging.model.code+' · '+data.packaging.model.title:''):'')+
          (data.contact.notes?'\nObservații: '+data.contact.notes:'')+
          (data.discountCode?'\nReducere: '+data.discountCode+' · '+money(data.discount):'')+
          (data.promoter?'\nPromotor: '+data.promoter:'')+'\nTotal: '+(order.total===null?'de confirmat':money(order.total)),order.created_at).run();
    }
    return json({...shopPayment(settings,numbered), whatsappItems:data.items.filter(line=>!line.collage && !line.appointment).map(line=>line.code) });
  }

  if (action==='file' && request.method==='PUT') {
    const kind=url.searchParams.get('kind');
    const lineCode=url.searchParams.get('line') || '';
    const fileId=url.searchParams.get('id') || '';
    if (order.archived_at) return shopError('Comanda a fost arhivată.',409);
    if (!SHOP_ID.test(fileId) || !((kind==='photo' && order.status==='draft' && data.items.some(line=>line.collage && (line.originalCode || line.code)===lineCode)) ||
        (kind==='proof' && order.status==='received' && order.total!==null && order.total>0 && (data.demo || shopPayment(settings,order).iban)))) {
      return shopError('Atașamentul nu este permis.');
    }
    const length=Number(request.headers.get('content-length'));
    if (length>SHOP_FILE_LIMIT) return shopError('Fișierul trebuie să aibă cel mult 12 MB.',413);
    const reader=request.body?.getReader();
    if (!reader) return shopError('Alege un fișier.');
    const chunks=[]; let size=0;
    while (true) {
      const {done,value}=await reader.read();
      if (done) break;
      size+=value.byteLength;
      if (size>SHOP_FILE_LIMIT) { await reader.cancel(); return shopError('Fișierul trebuie să aibă cel mult 12 MB.',413); }
      chunks.push(value);
    }
    const bytes=await new Blob(chunks).arrayBuffer();
    const type=shopSignature(bytes,kind);
    if (!type) return shopError('Încarcă JPG, PNG, WebP pentru colaje sau JPG, PNG, PDF pentru dovada plății.');
    const count=await env.DB.prepare("SELECT COUNT(*) AS n FROM shop_order_files WHERE order_id=? AND kind=?").bind(id,kind).first();
    const exists=await env.DB.prepare("SELECT file_id FROM shop_order_files WHERE order_id=? AND file_id=?").bind(id,fileId).first();
    if (!exists && count.n>=(kind==='proof'?5:60)) return shopError('Ai atins limita de atașamente pentru această comandă.');
    await env.BUCKET.put('shop/'+id+'/'+fileId,bytes,{httpMetadata:{contentType:type}});
    const name=shopText(request.headers.get('x-avator-file-name')?.replace(/[^a-z0-9_.-]/gi,'_'),120) || 'document';
    const position=Number(url.searchParams.get('position'));
    const insert=env.DB.prepare('INSERT INTO shop_order_files (order_id,file_id,kind,line_code,name,size,uploaded_at,position) SELECT ?,?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM shop_orders WHERE id=? AND archived_at IS NULL AND purged_at IS NULL) ON CONFLICT(order_id,file_id) DO NOTHING')
      .bind(id,fileId,kind,lineCode,name,size,new Date().toISOString(),Number.isInteger(position)&&position>0?position:null,id);
    const [stored]=kind==='proof'?await env.DB.batch([
      insert,
      env.DB.prepare("UPDATE shop_orders SET payment_stage='proof_received',workflow_revision=workflow_revision+1 WHERE id=? AND payment_stage='unpaid' AND changes()>0").bind(id)
    ]):[await insert.run()];
    if(!stored.meta.changes&&!exists){await env.BUCKET.delete('shop/'+id+'/'+fileId);return shopError('Comanda nu mai acceptă fișiere.',409);}
    return json({ ok:true });
  }
  return shopError('Pagină indisponibilă.',404);
}

export default {
  async fetch(request, env) {
    env={...env,BUCKET:databaseBucket(env.DB)};
    const incomingHeaders = new Headers(request.headers);
    for (const name of [...incomingHeaders.keys()]) {
      if (name.startsWith('oai-authenticated-')) incomingHeaders.delete(name);
    }
    request = new Request(request,{headers:incomingHeaders});

    const url = new URL(request.url);
    const portfolioAsset=url.pathname.startsWith('/media/portofoliu/') || /^\/api\/admin\/portofoliu\/imagine(?:\/|$)/.test(url.pathname);
    if (portfolioAsset || url.pathname.startsWith('/media/produse/') || url.pathname === '/api/admin/produse/imagine') {
      try { return await catalogImage(request,env,portfolioAsset); }
      catch { return error('Imaginea nu a putut fi procesată. Încearcă din nou.',503); }
    }
    if (url.pathname.startsWith('/api/')) {
      try {
        if (/^\/api\/admin\/shop-orders(?:\/|$)/.test(url.pathname)) {
          if (!await allowed(request,env)) return error('Acces de administrator necesar.',401);
          return await shop(request,env,true);
        }
        if (url.pathname==='/api/admin/qr')return await qrAccess(request,env);
        if (url.pathname==='/api/admin/numerotare') return await numberRegister(request,env);
        if (url.pathname.startsWith('/api/admin/comenzi/')) return await orderManagement(request,env);
        if (/^\/api\/promotor(?:\/|$)/.test(url.pathname)) return await partnerPortal(request,env);
        if (/^\/api\/admin\/incetari(?:\/|$)/.test(url.pathname)) return await partnerPortal(request,env,true);
        if (/^\/api\/admin\/promotori(?:\/|$)/.test(url.pathname)) return await partnerEndpoint(request,env);
        if (url.pathname==='/api/admin/prezentare') {
          if (!await allowed(request,env)) return error('Acces de administrator necesar.',401);
          if (request.method!=='GET') return error('Metodă nepermisă.',405);
          const [orders, inbox, terminations, settings] = await Promise.all([
            env.DB.prepare("SELECT count(*) AS total,COALESCE(SUM(json_extract(data,'$.source')='manual'),0) AS manual FROM shop_orders WHERE status='received' AND archived_at IS NULL AND purged_at IS NULL AND id NOT IN (SELECT id FROM launch_excluded_requests)").first(),
            env.DB.prepare("SELECT count(*) AS total FROM avator_requests WHERE state='new' AND item_key NOT LIKE 'Comandă AVT-C-%' AND id NOT IN (SELECT id FROM launch_excluded_requests)").first(),
            env.DB.prepare("SELECT count(*) AS total FROM partner_termination WHERE state IN ('submitted','review','approved')").first(),
            shopSettings(env)
          ]);
          return json({orders,inbox:inbox.total,terminations:terminations.total,closed:settings.closed,ordersPaused:settings.ordersPaused});
        }
        if (url.pathname==='/api/admin/notificari') return await adminNotifications(request,env);
        if (url.pathname==='/api/admin/carduri-cadou') return await giftCardsEndpoint(request,env);
        if (url.pathname==='/api/admin/reduceri') return await promotionsEndpoint(request,env);
        if (/^\/api\/admin\/documente(?:\/|$)/.test(url.pathname)) return await fiscalDocuments(request,env);
        if (['/api/shop/produse','/api/admin/produse'].includes(url.pathname)) return await productsEndpoint(request, env);
        if (['/api/portofoliu', '/api/admin/portofoliu'].includes(url.pathname)) return await portfolio(request, env);
        if (['/api/shop/config', '/api/shop/coduri', '/api/admin/magazin','/api/admin/magazin/stare'].includes(url.pathname) || url.pathname.startsWith('/api/admin/magazin/files/')) return await shopConfiguration(request, env);
        return url.pathname.startsWith('/api/shop/orders') ? await shop(request, env) : await requests(request, env, catalog); }
      catch (err) {
        console.error('AVATOR requests:', err?.name);
        return Response.json({ error: 'Serviciul este temporar indisponibil. Încearcă din nou.' },
          { status: 503, headers: { 'cache-control': 'no-store' } });
      }
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    if (url.pathname === '/assets/Catalog-AVATOR.pdf') return new Response(null, { status: 404 });
    const assetPath = ['/','/index.html','/produse.html','/solicitare.html','/finalizare.html','/plata.html','/evenimente.html','/produs.html'].includes(url.pathname) ? '/magazin.html' : url.pathname;
    const modelAsset=/^\/assets\/shop\/(?:print\/)?(AV[NR]-\d{3})\.webp$/.exec(assetPath);
    const type = assets[assetPath] || (modelAsset && updatedProductCodes.has(modelAsset[1]) ? 'image/webp' : undefined);
    if (!type) return new Response('Pagina nu a fost găsită.', { status: 404 });
    if (type.startsWith('text/html') && !['/administrare.html','/promotor.html','/comanda.html','/plata.html','/termeni.html','/confidentialitate.html','/livrare-retur.html'].includes(url.pathname)) {
      const settings = await shopSettings(env);
      if (settings.closed) {
        const message = (settings.maintenanceMessage || DEFAULT_MAINTENANCE).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
        return new Response(request.method==='HEAD'?null:`<!doctype html><html lang="ro"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AVATOR | Revenim în curând</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#171814;color:#faf5eb;font:1rem/1.6 system-ui}main{max-width:36rem;margin:1.5rem;padding:clamp(1.5rem,5vw,4rem);border:1px solid #6f5e3d;border-radius:1rem;background:#22231e}strong{color:#e4c487;letter-spacing:.2em}h1{font-size:clamp(2rem,7vw,3rem);line-height:1.1}p{white-space:pre-wrap}</style><main><strong>AVATOR</strong><h1>Revenim în curând!</h1><p>${message}</p><small>Echipa AVATOR</small></main></html>`,{status:503,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','retry-after':'3600','x-content-type-options':'nosniff'}});
      }
    }
    const headers = {
      'content-type': type,
      'cache-control': type.startsWith('text/html') ? 'no-cache' : 'public, max-age=3600',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'same-origin'
    };
    const assetURL = new URL(assetPath, url.origin);
    const response = await env.ASSETS.fetch(new Request(assetURL,{method:request.method}));
    return new Response(request.method==='HEAD'?null:response.body,{status:response.status,headers});
  }
};