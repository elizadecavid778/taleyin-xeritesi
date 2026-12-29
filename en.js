/* tools/lang.mjs ilə qurulub, əl ilə dəyişməyin */

/* data.js */
// fayllardan biri yüklənməyibsə (zəif internet), səhifə özü yenidən açılır, ən çoxu 3 dəfə
if (typeof window !== 'undefined') addEventListener('load', () => { let ok = 0; try { ok = !!(Engine && act && act.ct && act.raid); } catch { } try { const n = +sessionStorage.rl || 0; if (ok) sessionStorage.removeItem('rl'); else if (n < 3) { sessionStorage.rl = n + 1; setTimeout(() => location.reload(), 600); } } catch { } });
// [iso2, iso3, xəritə id, ad, əhali, ÜDM mln$, hərbçi, hərbi xərc mln$, paytaxt uz., en, ərazi km², təxmini sahələr, il(hərbçi), il(xərc), quru qonşuları]
const DATA=[
["AF","AFG",4,'Afghanistan',43844111,17779,165000,278,69.1761,34.5228,652230,"",2020,2021,["UZB","TKM","TJK","PAK","IRN","CHN"]],
["AO","AGO",24,'Angola',39040039,121274,117000,1459,13.242,-8.81155,1246700,"",2020,2025,["ZMB","NAM","COD","COG"]],
["AL","ALB",8,'Albania',2349622,30512,8000,624,19.8172,41.3317,27400,"",2020,2025,["MNE","MKD","XKX","GRC"]],
["AD","AND",20,"Andorra",82904,4572,166,55,1.5218,42.5075,468,"ms",0,0,["ESP","FRA"]],
["AE","ARE",784,'UAE',11513149,614398,63000,22755,54.3705,24.4764,71020,"",2020,2014,["SAU","OMN"]],
["AR","ARG",32,"Argentina",45851378,685207,103000,3876,-58.4173,-34.6118,2736690,"",2020,2025,["URY","PRY","CHL","BRA","BOL"]],
["AM","ARM",51,'Armenia',3086600,29309,47000,1725,44.509,40.1596,28199,"",2020,2025,["TUR","IRN","GEO","AZE"]],
["AG","ATG",28,'Antigua and Barbuda',94209,2249,0,27,-61.8456,17.1175,440,"s",2020,0,[]],
["AU","AUS",36,'Australia',27611026,1804898,60000,35327,149.129,-35.282,7688287,"",2020,2025,[]],
["AT","AUT",40,'Austria',9206585,585553,23000,6353,16.3798,48.2201,82520,"",2020,2025,["CHE","SVK","SVN","LIE","ITA","HUN","DEU","CZE"]],
["AZ","AZE",31,'Azerbaijan',10243620,75938,82000,4939,49.8932,40.3834,82650,"",2020,2025,["TUR","RUS","IRN","GEO","ARM"]],
["BI","BDI",108,"Burundi",14390003,3652,31000,227,29.3639,-3.3784,25680,"",2020,2025,["TZA","RWA","COD"]],
["BE","BEL",56,'Belgium',11919402,725466,24000,14532,4.36761,50.8371,30494,"",2020,2025,["NLD","LUX","DEU","FRA"]],
["BJ","BEN",204,"Benin",14814460,29089,12000,217,2.6323,6.4779,112760,"",2020,2025,["TGO","NGA","NER","BFA"]],
["BF","BFA",854,"Burkina Faso",24074580,27627,11000,892,-1.53395,12.3605,273600,"",2020,2025,["TGO","NER","MLI","GHA","CIV","BEN"]],
["BD","BGD",50,'Bangladesh',175686899,456319,227000,3827,90.4113,23.7055,130170,"",2020,2025,["IND","MMR"]],
["BG","BGR",100,'Bulgaria',6430284,131375,37000,2589,23.3238,42.7105,108560,"",2020,2025,["TUR","SRB","ROU","MKD","GRC"]],
["BH","BHR",48,'Bahrain',1603260,48966,19000,1468,50.5354,26.1921,800,"",2020,2025,[]],
["BS","BHS",44,'Bahamas',403033,17219,2000,207,-77.339,25.0661,10010,"s",2020,0,[]],
["BA","BIH",70,'Bosnia and Herzegovina',3140095,33510,11000,231,18.4214,43.8607,51200,"",2020,2025,["SRB","MNE","HRV"]],
["BY","BLR",112,"Belarus",9082690,93397,158000,1939,27.5766,53.9678,202976,"",2020,2025,["UKR","RUS","POL","LTU","LVA"]],
["BZ","BLZ",84,'Belize',422924,3334,2000,33,-88.7713,17.2534,22810,"",2020,2025,["MEX","GTM"]],
["BO","BOL",68,'Bolivia',12581843,64769,71000,688,-66.1936,-13.9908,1087959,"",2020,2025,["PER","PRY","CHL","BRA","ARG"]],
["BR","BRA",76,'Brazil',212812405,2279920,762000,23950,-47.9292,-15.7801,8358140,"",2020,2025,["VEN","URY","SUR","PER","PRY","GUY","FRA","COL","BOL","ARG"]],
["BB","BRB",52,"Barbados",282623,8017,1000,96,-59.6105,13.0935,431,"s",2020,0,[]],
["BN","BRN",96,'Brunei',466330,14997,8000,560,114.946,4.94199,5270,"",2020,2024,["MYS"]],
["BT","BTN",64,'Bhutan',796682,3654,6000,44,89.6177,27.5768,38140,"s",2000,0,["IND","CHN"]],
["BW","BWA",72,'Botswana',2562122,19926,9000,614,25.9201,-24.6544,566730,"",2020,2025,["ZWE","ZAF","NAM"]],
["CF","CAF",140,'Central African Republic',5513282,4816,10000,74,21.6407,5.63056,622980,"",2020,2025,["SSD","SDN","COD","COG","TCD","CMR"]],
["CA","CAN",124,'Canada',41651653,2321182,72000,37494,-75.6919,45.4215,8788700,"",2020,2025,["USA"]],
["CH","CHE",756,'Switzerland',9087659,1043530,20000,7591,7.44821,46.948,39510,"",2020,2025,["LIE","ITA","DEU","FRA","AUT"]],
["CL","CHL",152,'Chile',19859921,357371,114000,5328,-70.6475,-33.475,742032,"",2020,2025,["PER","BOL","ARG"]],
["CN","CHN",156,'China',1406585000,19498039,2535000,335524,116.286,40.0495,9388210,"",2020,2025,["VNM","TJK","RUS","PAK","PRK","NPL","MNG","LAO","KGZ","KAZ","IND","MMR","BTN","AFG"]],
["CI","CIV",384,'Côte d’Ivoire',32711547,99774,27000,759,-4.0305,5.332,318000,"",2020,2025,["MLI","LBR","GIN","GHA","BFA"]],
["CM","CMR",120,'Cameroon',29879337,59241,34000,627,11.5174,3.8721,472710,"",2020,2025,["NGA","GAB","GNQ","COG","TCD","CAF"]],
["CD","COD",180,'DR Congo',112832473,92834,134000,1225,15.3222,-4.325,2267050,"",2020,2025,["ZMB","UGA","TZA","SSD","RWA","COG","CAF","BDI","AGO"]],
["CG","COG",178,'Congo',6484437,16307,12000,205,15.2662,-4.2767,341500,"",2020,2025,["GAB","COD","CAF","CMR","AGO"]],
["CO","COL",170,'Colombia',53425635,457095,428000,14503,-74.082,4.60987,1109500,"",2020,2025,["VEN","PER","PAN","ECU","BRA"]],
["KM","COM",174,'Comoros',882847,1796,1766,22,43.2418,-11.6986,1870,"ms",0,0,[]],
["CV","CPV",132,'Cape Verde',527326,3057,1000,20,-23.5087,14.9218,4030,"",2020,2025,[]],
["CR","CRI",188,'Costa Rica',5152950,102905,10000,1235,-84.0089,9.63701,50560,"s",2020,2025,["PAN","NIC"]],
["CU","CUB",192,'Cuba',10937203,107352,76000,129,-82.3667,23.1333,103800,"",2020,2018,[]],
["CY","CYP",196,'Cyprus',1370754,43294,13000,663,33.3736,35.1676,9240,"",2020,2025,[]],
["CZ","CZE",203,'Czechia',10912670,391027,27000,7051,14.4205,50.0878,77156,"",2020,2025,["SVK","POL","DEU","AUT"]],
["DE","DEU",276,'Germany',83522129,5118496,183000,113586,13.4115,52.5235,349430,"",2020,2025,["CHE","POL","NLD","LUX","FRA","DNK","CZE","BEL","AUT"]],
["DJ","DJI",262,'Djibouti',1184076,4489,13000,54,43.1425,11.5806,23180,"s",2020,2008,["ETH","ERI"]],
["DM","DMA",212,'Dominica',65871,738,132,9,-61.39,15.2976,751,"ms",0,0,[]],
["DK","DNK",208,'Denmark',6009169,470948,15000,14949,12.5681,55.6763,40000,"",2020,2025,["DEU"]],
["DO","DOM",214,'Dominican Republic',11520487,127407,71000,1037,-69.8908,18.479,48198,"",2020,2025,["HTI"]],
["DZ","DZA",12,'Algeria',47435312,287031,326000,25439,3.05097,36.7397,2381740,"",2020,2025,["TUN","NER","MAR","MRT","MLI","LBY"]],
["EC","ECU",218,'Ecuador',18289896,130321,42000,2736,-78.5243,-0.229498,248360,"",2020,2025,["PER","COL"]],
["EG","EGY",818,'Egypt',118365995,365255,836000,2502,31.2461,30.0982,995450,"",2020,2025,["SDN","LBY","ISR","PSE"]],
["ER","ERI",232,'Eritrea',3607003,2065,202000,25,38.9183,15.3315,120800,"s",2020,2003,["SDN","ETH","DJI"]],
["ES","ESP",724,'Spain',49359198,1909685,199000,40212,-3.70327,40.4167,499686,"",2020,2025,["PRT","FRA","AND"]],
["EE","EST",233,'Estonia',1365370,47318,7000,1576,24.7586,59.4392,42730,"",2020,2025,["RUS","LVA"]],
["ET","ETH",231,'Ethiopia',135472051,126359,138000,528,38.7468,9.02274,1122135,"",2020,2025,["SSD","SDN","SOM","KEN","ERI","DJI"]],
["FI","FIN",246,'Finland',5644426,318410,22000,8082,24.9525,60.1608,304000,"",2020,2025,["SWE","RUS","NOR"]],
["FJ","FJI",242,'Fiji',933154,6175,4000,81,178.399,-18.1149,18333,"",2020,2025,[]],
["FR","FRA",250,'France',68997455,3379843,304000,68008,2.35097,48.8566,538950,"",2020,2025,["CHE","SUR","ESP","MCO","LUX","ITA","DEU","BRA","BEL","AND"]],
["FM","FSM",583,'Micronesia',113683,515,227,6,158.185,6.91771,701,"ms",0,0,[]],
["GA","GAB",266,'Gabon',2593130,23752,7000,356,9.45162,0.38832,257670,"",2020,2025,["GNQ","COG","CMR"]],
["GB","GBR",826,'United Kingdom',69502000,4008819,153000,88977,-0.126236,51.5002,241930,"",2020,2025,["IRL"]],
["GE","GEO",268,'Georgia',3935766,39537,26000,658,44.793,41.71,69490,"",2020,2025,["TUR","RUS","AZE","ARM"]],
["GH","GHA",288,'Ghana',35064272,114210,16000,507,-0.20795,5.57045,227533,"",2020,2025,["TGO","CIV","BFA"]],
["GN","GIN",324,'Guinea',15099727,42451,13000,601,-13.7,9.51667,245720,"",2020,2025,["SLE","SEN","MLI","LBR","GNB","CIV"]],
["GM","GMB",270,'Gambia',2822093,2802,4000,15,-16.5885,13.4495,10120,"",2020,2025,["SEN"]],
["GW","GNB",624,'Guinea-Bissau',2249515,2525,4000,22,-15.1804,11.8037,28120,"",2020,2025,["SEN","GIN"]],
["GQ","GNQ",226,'Equatorial Guinea',1938431,12823,1000,121,8.7741,3.7523,28052,"",2020,2025,["GAB","CMR"]],
["GR","GRC",300,'Greece',10369461,280636,147000,8388,23.7166,37.9792,128900,"",2020,2025,["TUR","MKD","BGR","ALB"]],
["GD","GRD",308,'Grenada',117303,1460,235,18,-61.7449,12.0653,344,"ms",0,0,[]],
["GT","GTM",320,'Guatemala',18687881,123306,43000,633,-90.5328,14.6248,107160,"",2020,2025,["MEX","HND","SLV","BLZ"]],
["GY","GUY",328,'Guyana',835986,26765,3000,248,-58.1548,6.80461,211140,"",2020,2025,["VEN","SUR","BRA"]],
["HN","HND",340,"Honduras",11005850,39601,23000,580,-87.4667,15.1333,111890,"",2020,2025,["NIC","GTM","SLV"]],
["HR","HRV",191,'Croatia',3874993,106248,20000,2102,15.9614,45.8069,55960,"",2020,2025,["SVN","SRB","MNE","HUN","BIH"]],
["HT","HTI",332,"Haiti",11906095,32077,1000,39,-72.3288,18.5392,27560,"",2020,2025,["DOM"]],
["HU","HUN",348,'Hungary',9513965,246490,46000,5002,19.0408,47.4984,91260,"",2020,2025,["UKR","SVK","SVN","SRB","ROU","HRV","AUT"]],
["ID","IDN",360,'Indonesia',285721236,1445643,676000,15025,106.83,-6.19752,1892410,"",2020,2025,["TLS","PNG","MYS"]],
["IN","IND",356,'India',1463865525,3908963,3068000,92057,77.225,28.6353,2973190,"",2020,2025,["PAK","NPL","CHN","MMR","BTN","BGD"]],
["IE","IRL",372,'Ireland',5475422,680748,9000,1551,-6.26749,53.3441,68890,"",2020,2025,["GBR"]],
["IR","IRN",364,'Iran',92417681,443228,650000,7396,51.4447,35.6878,1622500,"",2020,2025,["TKM","TUR","PAK","IRQ","AZE","ARM","AFG"]],
["IQ","IRQ",368,'Iraq',47020774,229225,459000,6448,44.394,33.3302,434130,"",2020,2025,["TUR","SYR","SAU","KWT","JOR","IRN"]],
["IS","ISL",352,'Iceland',391884,38471,0,462,-21.8952,64.1353,100830,"s",2020,2025,[]],
["IL","ISR",376,'Israel',10122800,616595,178000,48281,35.2035,31.7717,21640,"",2020,2025,["SYR","LBN","JOR","PSE","EGY"]],
["IT","ITA",380,'Italy',58943146,2559415,338000,48144,12.4823,41.8955,295720,"",2020,2025,["CHE","SVN","SMR","FRA","AUT"]],
["JM","JAM",388,'Jamaica',2837077,22705,6000,287,-76.792,17.9927,10830,"",2020,2025,[]],
["JO","JOR",400,'Jordan',11520684,61610,116000,2555,35.9263,31.9497,88794,"",2020,2025,["SYR","SAU","ISR","PSE","IRQ"]],
["JP","JPN",392,'Japan',123366734,4435163,261000,62158,139.77,35.67,364500,"",2020,2025,[]],
["KZ","KAZ",398,'Kazakhstan',20843754,306330,71000,1309,71.4382,51.1879,2699700,"",2020,2025,["UZB","TKM","RUS","KGZ","CHN"]],
["KE","KEN",404,'Kenya',57532493,135941,24000,1470,36.8126,-1.27975,580880,"",2020,2025,["UGA","TZA","SSD","SOM","ETH"]],
["KG","KGZ",417,'Kyrgyzstan',7343064,22624,21000,601,74.6057,42.8851,191800,"",2020,2025,["UZB","TJK","KAZ","CHN"]],
["KH","KHM",116,'Cambodia',17847982,51267,191000,739,104.874,11.5556,176520,"",2020,2025,["VNM","THA","LAO"]],
["KI","KIR",296,"Kiribati",136488,383,273,5,172.979,1.32905,811,"ms",0,0,[]],
["KN","KNA",659,'St. Kitts and Nevis',46922,1174,94,14,-62.7309,17.3,261,"ms",0,0,[]],
["KR","KOR",410,'South Korea',51684564,1881748,569000,47771,126.957,37.5323,97600,"",2020,2025,["PRK"]],
["KW","KWT",414,'Kuwait',4865298,157209,25000,8088,47.9824,29.3721,17820,"",2020,2025,["SAU","IRQ"]],
["LA","LAO",418,"Laos",7873046,18303,129000,23,102.177,18.5826,230800,"",2020,2013,["VNM","THA","CHN","KHM","MMR"]],
["LB","LBN",422,'Lebanon',5849421,36878,80000,828,35.5134,33.8872,10230,"",2020,2025,["SYR","ISR"]],
["LR","LBR",430,'Liberia',5731206,5216,2000,44,-10.7957,6.30039,96320,"",2020,2025,["SLE","GIN","CIV"]],
["LY","LBY",434,'Libya',7458555,44554,0,1573,13.1072,32.8578,1759540,"",2020,2023,["TUN","SDN","NER","EGY","TCD","DZA"]],
["LC","LCA",662,'St. Lucia',180149,2656,360,32,-60.9832,14,610,"ms",0,0,[]],
["LI","LIE",438,'Liechtenstein',41057,8906,82,107,9.52148,47.1411,160,"ms",0,0,["CHE","AUT"]],
["LK","LKA",144,'Sri Lanka',21756000,108825,317000,1391,79.8528,6.92148,61860,"",2020,2025,[]],
["LS","LSO",426,'Lesotho',2363325,2519,2000,40,27.7167,-29.5208,30360,"",2020,2025,["ZAF"]],
["LT","LTU",440,'Lithuania',2889128,96175,37000,2952,25.2799,54.6896,62590,"",2020,2025,["RUS","POL","LVA","BLR"]],
["LU","LUX",442,'Luxembourg',686466,101158,1000,855,6.1296,49.61,2574,"",2020,2025,["DEU","FRA","BEL"]],
["LV","LVA",428,'Latvia',1852831,49328,9000,1732,24.1048,56.9465,62230,"",2020,2025,["RUS","LTU","EST","BLR"]],
["MA","MAR",504,'Morocco',38430770,183973,246000,6331,-6.8704,33.9905,446300,"",2020,2025,["DZA"]],
["MC","MCO",492,'Monaco',38341,11975,77,144,7.41891,43.7325,2,"ms",0,0,["FRA"]],
["MD","MDA",498,"Moldova",2377108,20352,6000,113,28.8497,47.0167,32930,"",2020,2025,["UKR","ROU"]],
["MG","MDG",450,'Madagascar',32740678,19479,22000,120,45.7167,-20.4667,581800,"",2020,2025,[]],
["MV","MDV",462,'Maldives',529676,7742,5000,93,73.5109,4.1742,298,"s",2000,0,[]],
["MX","MEX",484,'Mexico',131946900,1835039,341000,13648,-99.1276,19.427,1943950,"",2020,2025,["USA","GTM","BLZ"]],
["MH","MHL",584,'Marshall Islands',36282,303,73,4,171.135,7.11046,181,"ms",0,0,[]],
["MK","MKD",807,'North Macedonia',1820509,20222,16000,375,21.4361,42.0024,25220,"",2020,2025,["SRB","XKX","GRC","BGR","ALB"]],
["ML","MLI",466,"Mali",25198821,30134,41000,953,-7.50034,13.5667,1220190,"",2020,2025,["SEN","NER","MRT","GIN","CIV","BFA","DZA"]],
["MT","MLT",470,"Malta",581252,27899,2000,125,14.5189,35.9042,315,"",2020,2025,[]],
["MM","MMR",104,'Myanmar (Burma)',54850648,84502,463000,5011,95.9562,21.914,652670,"",2020,2024,["THA","LAO","IND","CHN","BGD"]],
["ME","MNE",499,'Montenegro',623115,9344,12000,177,19.2595,42.4602,13450,"",2020,2025,["SRB","XKX","HRV","BIH","ALB"]],
["MN","MNG",496,'Mongolia',3572835,25369,18000,221,106.937,47.9129,1558501,"",2020,2025,["RUS","CHN"]],
["MZ","MOZ",508,'Mozambique',35631653,23538,11000,468,32.5713,-25.9664,786380,"",2020,2025,["ZWE","ZMB","TZA","SWZ","ZAF","MWI"]],
["MR","MRT",478,'Mauritania',5315065,12358,21000,322,-15.9824,18.2367,1030700,"",2020,2025,["SEN","MLI","DZA"]],
["MU","MUS",480,'Mauritius',1243741,17617,3000,24,57.4977,-20.1605,2000,"",2020,2025,[]],
["MW","MWI",454,'Malawi',22216120,14140,15000,163,33.7703,-13.9899,94280,"",2020,2025,["ZMB","TZA","MOZ"]],
["MY","MYS",458,'Malaysia',35977838,472731,136000,4933,101.684,3.12433,328550,"",2020,2025,["THA","IDN","BRN"]],
["NA","NAM",516,'Namibia',3092816,15080,16000,411,17.0931,-22.5648,823290,"",2020,2025,["ZMB","ZAF","BWA","AGO"]],
["NE","NER",562,"Niger",27917831,21230,10000,489,2.1073,13.514,1266700,"",2020,2025,["NGA","MLI","LBY","TCD","BFA","BEN","DZA"]],
["NG","NGA",566,'Nigeria',237527782,290794,223000,2102,7.48906,9.05804,910770,"",2020,2025,["NER","TCD","CMR","BEN"]],
["NI","NIC",558,'Nicaragua',7007502,22237,12000,116,-86.2734,12.1475,120340,"",2020,2025,["HND","CRI"]],
["NL","NLD",528,'Netherlands',18087118,1322735,41000,28944,4.89095,52.3738,33670,"",2020,2025,["DEU","BEL"]],
["NO","NOR",578,'Norway',5610870,530756,25000,17034,10.7387,59.9138,364270,"",2020,2025,["SWE","RUS","FIN"]],
["NP","NPL",524,"Nepal",29618118,45490,112000,428,85.3157,27.6939,143350,"",2020,2025,["IND","CHN"]],
["NR","NRU",520,"Nauru",12025,176,24,2,166.920867,-0.5477,21,"ms",0,0,[]],
["NZ","NZL",554,'New Zealand',5324700,264057,10000,2856,174.776,-41.2865,263310,"",2020,2025,[]],
["OM","OMN",512,"Oman",5494691,109727,47000,5988,58.5874,23.6105,309500,"",2020,2025,["YEM","ARE","SAU"]],
["PK","PAK",586,"Pakistan",255219554,408629,943000,11871,72.8,30.5167,770880,"",2020,2025,["IRN","IND","CHN","AFG"]],
["PA","PAN",591,"Panama",4571189,90699,28000,1088,-79.5188,8.99427,74180,"s",2020,2025,["CRI","COL"]],
["PE","PER",604,"Peru",34576665,334855,158000,2596,-77.0465,-12.0931,1280000,"",2020,2025,["ECU","COL","CHL","BRA","BOL"]],
["PH","PHL",608,'Philippines',116786962,487086,157000,6379,121.035,14.5515,298170,"",2020,2025,[]],
["PW","PLW",585,"Palau",17663,352,35,4,134.479,7.34194,460,"ms",0,0,[]],
["PG","PNG",598,'Papua New Guinea',10762817,33106,4000,106,147.194,-9.47357,452860,"",2020,2025,["IDN"]],
["PL","POL",616,'Poland',36415130,1041178,189000,46760,21.02,52.26,306070,"",2020,2025,["UKR","SVK","RUS","LTU","DEU","CZE","BLR"]],
["KP","PRK",408,'North Korea',26571036,39857,1469000,1604,125.754,39.0319,120410,"g",2020,2018,["KOR","RUS","CHN"]],
["PT","PRT",620,'Portugal',11405627,348643,52000,5861,-9.13552,38.7072,91606,"",2020,2025,["ESP"]],
["PY","PRY",600,'Paraguay',7013078,49278,29000,421,-57.6362,-25.3005,396012,"",2020,2025,["BRA","BOL","ARG"]],
["PS","PSE",275,'Palestine',5413596,17167,0,206,35.2,31.9,6025,"s",2020,0,["JOR","ISR","EGY"]],
["QA","QAT",634,'Qatar',2873401,215560,22000,15412,51.5082,25.2948,11490,"",2020,2022,["SAU"]],
["RO","ROU",642,'Romania',19042237,431700,128000,9725,26.0979,44.4479,230080,"",2020,2025,["UKR","SRB","MDA","HUN","BGR"]],
["RU","RUS",643,'Russia',143513328,2561310,1454000,190417,37.6176,55.7558,16376870,"",2020,2025,["UKR","POL","NOR","PRK","MNG","LTU","LVA","KAZ","GEO","FIN","EST","CHN","BLR","AZE"]],
["RW","RWA",646,'Rwanda',14569341,16372,35000,191,30.0587,-1.95325,23763,"",2020,2025,["UGA","TZA","COD","BDI"]],
["SA","SAU",682,'Saudi Arabia',36973555,1273555,282000,83181,46.6977,24.6748,2149690,"",2020,2025,["YEM","ARE","QAT","OMN","KWT","JOR","IRQ"]],
["SD","SDN",729,"Sudan",51662147,60163,144000,369,32.5363,15.5932,1868000,"",2020,2021,["SSD","LBY","ETH","ERI","EGY","TCD","CAF"]],
["SN","SEN",686,'Senegal',18931966,42486,19000,567,-17.4734,14.7247,192530,"",2020,2025,["MRT","MLI","GNB","GIN","GMB"]],
["SG","SGP",702,'Singapore',6111175,603870,59000,17438,103.85,1.28941,725,"",2020,2025,[]],
["SB","SLB",90,'Solomon Islands',838645,1750,1677,21,159.949,-9.42676,27990,"ms",0,0,[]],
["SL","SLE",694,'Sierra Leone',8819794,7464,9000,32,-13.2134,8.4821,72180,"",2020,2025,["LBR","GIN"]],
["SV","SLV",222,'El Salvador',6365503,36708,42000,490,-89.2073,13.7034,20720,"",2020,2025,["HND","GTM"]],
["SM","SMR",674,'San Marino',34109,2027,68,24,12.4486,43.9322,61,"ms",0,0,["ITA"]],
["SO","SOM",706,'Somalia',19654739,13234,14000,199,45.3254,2.07515,627340,"",2020,2025,["KEN","ETH"]],
["RS","SRB",688,'Serbia',6549901,101547,32000,2781,20.4656,44.8024,87589,"",2020,2025,["ROU","MNE","MKD","XKX","HUN","HRV","BGR","BIH"]],
["SS","SSD",728,'South Sudan',12188788,11998,53000,178,31.6,4.85,631930,"",2020,2025,["UGA","SDN","KEN","ETH","COD","CAF"]],
["ST","STP",678,'São Tomé and Príncipe',240254,972,1000,12,6.6071,0.20618,960,"s",1999,0,[]],
["SR","SUR",740,'Suriname',639850,4745,2000,57,-55.1679,5.8232,160508,"s",2020,0,["GUY","FRA","BRA"]],
["SK","SVK",703,'Slovakia',5414429,154530,18000,3118,17.1073,48.1484,48080,"",2020,2025,["UKR","POL","HUN","CZE","AUT"]],
["SI","SVN",705,'Slovenia',2132979,80422,7000,1222,14.5044,46.0546,20135,"",2020,2025,["ITA","HUN","HRV","AUT"]],
["SE","SWE",752,'Sweden',10596620,676540,15000,16473,18.0645,59.3327,407270,"",2020,2025,["NOR","FIN"]],
["SZ","SWZ",748,'Eswatini',1256174,5401,3000,93,31.4659,-26.5225,17200,"",1999,2025,["ZAF","MOZ"]],
["SC","SYC",690,'Seychelles',122730,2387,0,28,55.4466,-4.6309,457,"",2020,2025,[]],
["SY","SYR",760,'Syria',25731836,23738,269000,285,36.3119,33.5146,183630,"s",2020,2011,["TUR","LBN","JOR","ISR","IRQ"]],
["TD","TCD",148,'Chad',21003705,21466,45000,649,15.0445,12.1048,1259200,"",2020,2025,["SDN","NGA","NER","LBY","CAF","CMR"]],
["TG","TGO",768,'Togo',8591626,11890,10000,205,1.2255,6.1228,54390,"",2020,2025,["GHA","BFA","BEN"]],
["TH","THA",764,'Thailand',71619863,576950,455000,5984,100.521,13.7308,510890,"",2020,2025,["MYS","LAO","KHM","MMR"]],
["TJ","TJK",762,'Tajikistan',10786734,17661,17000,247,68.7864,38.5878,138790,"",2020,2025,["UZB","KGZ","CHN","AFG"]],
["TM","TKM",795,'Turkmenistan',7618847,49829,57000,598,58.3794,37.9509,469930,"s",2020,1999,["UZB","KAZ","IRN","AFG"]],
["TL","TLS",626,'Timor-Leste',1418517,2001,2000,48,125.567,-8.56667,14870,"",2020,2025,["IDN"]],
["TO","TON",776,'Tonga',103742,684,207,8,-175.216,-21.136,720,"ms",0,0,[]],
["TT","TTO",780,'Trinidad and Tobago',1367764,25926,5000,230,-61.4789,10.6596,5128,"",2020,2025,[]],
["TN","TUN",788,'Tunisia',12348573,57279,48000,1485,10.21,36.7899,155360,"",2020,2025,["LBY","DZA"]],
["TR","TUR",792,'Turkey',85878556,1602860,512000,29987,32.3606,39.7153,769630,"",2020,2025,["SYR","IRQ","IRN","GRC","GEO","BGR","AZE","ARM"]],
["TZ","TZA",834,'Tanzania',70545865,95897,28000,1030,35.7382,-6.17486,884000,"",2020,2025,["ZMB","UGA","RWA","MOZ","MWI","KEN","COD","BDI"]],
["UG","UGA",800,'Uganda',51384894,61986,46000,1297,32.5729,0.314269,200520,"",2020,2025,["TZA","SSD","RWA","KEN","COD"]],
["UA","UKR",804,'Ukraine',38980376,214233,298000,84109,30.5038,50.4536,579400,"",2020,2025,["SVK","RUS","ROU","POL","MDA","HUN","BLR"]],
["UY","URY",858,'Uruguay',3384688,85347,22000,1954,-56.0675,-34.8941,175016,"",2020,2025,["BRA","ARG"]],
["US","USA",840,'USA',341784857,30769700,1395000,954387,-77.032,38.8895,9147420,"",2020,2025,["MEX","CAN"]],
["UZ","UZB",860,'Uzbekistan',37053428,169072,68000,1440,69.269,41.3052,438510,"",2020,2018,["TKM","TJK","KGZ","KAZ","AFG"]],
["VC","VCT",670,'St. Vincent and Grenadines',99924,1196,200,14,-61.2653,13.2035,389,"ms",0,0,[]],
["VE","VEN",862,'Venezuela',28516896,99661,343000,2128,-69.8371,9.08165,882050,"",2020,2017,["GUY","COL","BRA"]],
["VN","VNM",704,'Vietnam',101598527,514697,522000,10487,105.825,21.0069,313429,"",2020,2025,["LAO","CHN","KHM"]],
["VU","VUT",548,"Vanuatu",335169,1344,670,16,168.321,-17.7404,12189,"ms",0,0,[]],
["WS","WSM",882,"Samoa",219306,1288,439,15,-171.752,-13.8314,2780,"ms",0,0,[]],
["XK","XKX","Kosovo","Kosovo",1583956,12481,3168,235,20.926,42.565,10887,"m",0,2025,["SRB","MNE","MKD","ALB"]],
["YE","YEM",887,'Yemen',41773878,21606,40000,1715,44.2075,15.352,527968,"",2020,2014,["SAU","OMN"]],
["ZA","ZAF",710,'South Africa',64747319,449658,89000,3174,28.1871,-25.746,1213090,"",2020,2025,["ZWE","SWZ","NAM","MOZ","LSO","BWA"]],
["ZM","ZMB",894,'Zambia',21913874,31278,16000,406,28.2937,-15.3982,743390,"",2020,2025,["ZWE","TZA","NAM","MOZ","MWI","COD","AGO"]],
["ZW","ZWE",716,'Zimbabwe',16950795,48764,51000,160,31.0672,-17.8312,386850,"",2020,2025,["ZMB","ZAF","MOZ","BWA"]],
["TW","TWN",158,'Taiwan',23300000,850000,169000,18000,121.56,25.04,35980,"gms",0,0,[]]
];

const PL = (x, w) => x + ' ' + (String(x) === '1' ? w.replace(/ies$/, 'y').replace(/s$/, '') : w);
const enFix = (w, e) => { const P = {"Biləsuvar":"Bilasuvar","Xankəndi":"Khankendi","Yevlax":"Yevlakh","Gədəbəy":"Gadabay","Cəlilabad":"Jalilabad","Şirvan":"Shirvan","Zəngilan":"Zangilan","Hacıqabul":"Hajigabul","Göyçay":"Goychay","Gəncə":"Ganja","Sumqayıt":"Sumgait","Ağcabədi":"Aghjabadi","Lənkəran":"Lankaran","Şamaxı":"Shamakhi","İmişli":"Imishli","Naxçıvan":"Nakhchivan","Şəki":"Shaki","Kəlbəcər":"Kalbajar","Qax":"Gakh","Bakı":"Baku","Quba":"Quba","Tovuz":"Tovuz"}, N = {"ABŞ":"USA","Abbasilər xilafəti":"Abbasid Caliphate","Aksum":"Axum","Alanlar":"Alans","Almaniya":"Germany","Almaniya imperiyası":"German Empire","Almohadlar":"Almohad Caliphate","Almoravilər":"Almoravid dynasty","Anju imperiyası":"Angevin Empire","Annam":"Annam","Araqon":"Aragón","Astek imperiyası":"Aztec Empire","Atropatena":"Atropatene","Avar xaqanlığı":"Avars","Avstriya imperiyası":"Austrian Empire","Avstriya-Macarıstan":"Austria-Hungary","Ayuttaya":"Ayutthaya","Azərbaycan Xalq Cümhuriyyəti":"Azerbaijan Democratic Republic","Ağ Orda":"White Horde","Ağqoyunlu dövləti":"Aq Qoyunlu","Ağqvardiya Rusiyası":"White Russia","Bakı xanlığı":"Baku Khanate","Benqal":"Bengal","Bizans imperiyası":"Byzantine Empire","Bolqar xanlığı":"Bulgar Khanate","Britaniya Ost-Hind şirkəti":"British East India Company","Britaniya imperiyası":"British Empire","Bulqarlar":"Bulgars","Burqundiya":"Burgundy","Buxara xanlığı":"Bukhara Khanate","Böyük Moğol imperiyası":"Mughal Empire","Büveyhilər":"Buwayhid Emirates","BƏƏ sahili":"Trucial Oman","Cavad xanlığı":"Javad Khanate","Cağatay ulusu":"Chagatai Khanate","Cənubi Afrika İttifaqı":"Union of South Africa","Dakiya":"Dacia","Danimarka-Norveç":"Denmark-Norway","Dayvyet":"Đại Việt","Dehli sultanlığı":"Sultanate of Delhi","Eldənizlər":"Eldiguzids","Ermənistan":"Armenia","Etrusklar":"Etruscans","Fatimilər xilafəti":"Fatimid Caliphate","Frank krallığı":"Frankish Kingdom","Fransa":"France","Fulani imperiyası":"Fulani Empire","Göytürklər":"Göktürks","Gürcüstan krallığı":"Kingdom of Georgia","Gəncə xanlığı":"Ganja Khanate","Habsburq Niderlandı":"Habsburg Netherlands","Hafsilər":"Hafsid Caliphate","Han imperiyası":"Han","Hicaz":"Hejaz","Himyərilər":"Himyarite Kingdom","Hind-Parfiya":"Indo-Parthia","Hindu krallıqları":"Hindu kingdoms","Hun imperiyası":"Hunnic Empire","Hunlar (Xiongnu)":"Xiongnu","Həbəşistan":"Abyssinia","Jujan xaqanlığı":"Ruanruan","Kalmar ittifaqı":"Kalmar Union","Kanem-Bornu":"Kanem-Bornu","Kappadokiya":"Cappadocia","Karfagen":"Carthage","Karolinqlər imperiyası":"Carolingian Empire","Kastiliya":"Castille","Kazan xanlığı":"Kazan Khanate","Kelt krallıqları":"Celtic kingdoms","Keltlər":"Celts","Khmer imperiyası":"Khmer Empire","Kimək-qıpçaq xaqanlığı":"Kimek-Kipchak khaganate","Kiyev Rusu":"Kievan Rus","Kolumbiya":"Colombia","Kolxida":"Colchis","Koquryo":"Goguryeo","Kordova xilafəti":"Caliphate of Córdoba","Kordova əmirliyi":"Emirate of Córdoba","Koreya":"Korea","Koryo":"Goryeo","Lanqobardlar":"Lombards","Lyao":"Liao","Macarlar":"Magyars","Macarıstan":"Hungary","Macarıstan krallığı":"Imperial Hungary","Makedoniya":"Macedonia","Malakka":"Malacca","Malayya":"Malaya","Mali imperiyası":"Mali","Maqadha":"Magadha","Maratha dövlətləri":"Mahratta states","Maratha ittifaqı":"Maratha Confederacy","Maurya imperiyası":"Mauryan Empire","Mavretaniya":"Mauretania","Mayya şəhərləri":"Maya cities","Min imperiyası":"Ming Empire","Min varisləri":"Post-Ming Warlords","Monqol imperiyası":"Mongol Empire","Monqollar":"Mongols","Moskva knyazlığı":"Grand Duchy of Moscow","Moskva çarlığı":"Tsardom of Muscovy","Müqəddəs Roma imperiyası":"Holy Roman Empire","Məmlük sultanlığı":"Mamluk Sultanate","Mərinilər":"Merinides","Məsqət":"Muscat","Naxçıvan xanlığı":"Nakhchivan Khanate","Neapol krallığı":"Naples","Niderland":"Netherlands","Niderland Hindistanı":"Dutch East Indies","Niderland Respublikası":"Dutch Republic","Niderland krallığı":"United Kingdom of Netherlands","Noqay ordası":"Nogai Horde","Numidiya":"Kingdom of Syphax","Nəbatilər":"Nabatean Kingdom","Nəcd":"Arabia (Nejd)","On altı krallıq":"Sixteen Kingdoms","Orta Asiya xanlıqları":"Central Asian khanates","Osmanlı imperiyası":"Ottoman Empire","Osmanlı sultanlığı":"Ottoman Sultanate","Oyrat ittifaqı":"Oirat Confederation","Oğuzlar":"Oghuz","Papa dövləti":"Papal States","Paqan":"Pagan","Parfiya":"Parthian Empire","Parhe":"Parhae","Pekçe":"Paekche","Persiya":"Persia","Peçeneqlər":"Pechenegs","Polşa-Litva":"Poland-Lithuania","Portuqaliya":"Portugal","Prussiya":"Prussia","Ptolemeylər Misiri":"Ptolemaic Kingdom","Qafqaz Albaniyası":"Caucasian Albania","Qalisiya-Volın":"Principality of Galicia-Volhynia","Qana imperiyası":"Ghana","Qara xitaylar":"Kara Khitai Khaganate","Qarabağ xanlığı":"Karabakh Khanate","Qaraxanilər":"Karkhanids","Qazax xanlığı":"Kazakh Khanate","Quba xanlığı":"Quba Khanate","Qupta imperiyası":"Gupta Empire","Qıpçaq xanlıqları":"Cuman Khanates","Qıpçaqlar":"Cuman-Kipchak confederation","Qızıl Orda":"Golden Horde","Qərbi Almaniya":"West Germany","Qərbi Roma imperiyası":"Western Roman Empire","Qəznəvilər":"Ghaznavid Emirate","Racput knyazlıqları":"Rajput Clans and Small States","Racput krallıqları":"Rajput kingdoms","Roma Respublikası":"Roman Republic","Roma imperiyası":"Roman Empire","Rus knyazlıqları":"Rus principalities","Rusiya":"Russia","Rusiya imperiyası":"Russian Empire","SSRİ":"USSR","Sasani vassalları":"Sasanian vassals","Sasanilər imperiyası":"Sasanian Empire","Selevkilər":"Seleucid Kingdom","Seylon":"Ceylon","Siam":"Siam","Siciliya krallığı":"Sicily","Sikh dövləti":"Sikh Empire","Silla":"Silla","Skiflər":"Scythians","Sokoto xilafəti":"Sokoto Caliphate","Sonqay imperiyası":"Songhai","Sukhotay":"Kingdom of Sukhotai","Sun imperiyası":"Song Empire","Suy imperiyası":"Sui Empire","Szin":"Jin","Səba":"Saba","Səfəvilər":"Safavids","Səlcuqlu imperiyası":"Seljuk Empire","Talış xanlığı":"Talysh Khanate","Tan imperiyası":"Tang Empire","Tayfalar":"Tribes","Tevton ordeni":"Teutonic Knights","Teymuri əmirlikləri":"Timurid Emirates","Teymurilər imperiyası":"Timurid Empire","Tibet":"Tibet","Tibet imperiyası":"Tibetan Empire","Tiuanako":"Tiahuanaco Empire","Tolteklər":"Toltec Empire","Transvaal":"Transvaal","Tsin imperiyası":"Qing Empire","Turan":"Turan","Uari":"Huari Empire","Uyğur xaqanlığı":"Uyghurs","Uzaq Şərq Respublikası":"Far Eastern Republic","Vestqot krallığı":"Visigothic Kingdom","Vestqotlar":"Visigoths","Vicayanaqara":"Vijayanagara","Volqa Bulqariyası":"Volga Bulgars","Vəttasilər":"Watassid Morocco","Xivə xanlığı":"Khiva Khanate","Xəzər xaqanlığı":"Khazars","Yamato":"Yamato","Yaponiya (Fucivara)":"Imperial Japan (Fujiwara)","Yaponiya (Kamakura)":"Shogun Japan (Kamakura)","Yaponiya (Senqoku)":"Japan (Warring States)","Yaponiya (Tokuqava)":"Tokugawa shogunate","Yaponiya imperiyası":"Imperial Japan","Yueçjilər":"Yuezhi","Yunan şəhər-dövlətləri":"Greek city-states","Yuqoslaviya":"Yugoslavia","Zulu krallığı":"Zulu","Zənzibar":"Sultanate of Zanzibar","Zəyyanilər":"Zayyanid Caliphate","Çampa":"Champa","Çexoslovakiya":"Czechoslovakia","Çimu":"Chimú Empire","Çin Respublikası":"Chinese Warlords","Çjou dövlətləri":"Zhou states","Çola":"Cholas","Çola imperiyası":"Chola Empire","İdrisilər":"Idrisid Caliphate","İki Siciliya krallığı":"Kingdom of the Two Sicilies","İngiltərə":"England","İnka imperiyası":"Inca Empire","İran (Qacar dövrü)":"Iran (Qajar era)","İrəvan xanlığı":"Erivan Khanate","İskəndər imperiyası":"Empire of Alexander","İspaniya":"Spain","İspaniya imperiyası":"Spanish Habsburg","İsveç-Norveç":"Sweden–Norway","İsveçrə ittifaqı":"Swiss Confederation","İtaliya":"Italy","Şamaxı xanlığı":"Shamakhi Khanate","Şirvanşahlar":"Shirvanshahs","Şrivicaya":"Srivijaya Empire","Şəddadilər":"Shaddadids","Şəki xanlığı":"Shaki Khanate","Şərqi Almaniya":"East Germany","Şərqi Roma imperiyası":"Eastern Roman Empire","Şərqi Türküstan":"Xinjiang","Əhəmənilər imperiyası":"Achaemenid Empire","Əlcəzair dəyliyi":"Algiers","Ərəbistan":"Arabia","Əğləbilər":"Aghlabid Emirate","Albaniya":"Albania","Andorra":"Andorra","Anqola":"Angola","Antiqua və Barbuda":"Antigua and Barbuda","Argentina":"Argentina","Avstraliya":"Australia","Avstriya":"Austria","Azərbaycan":"Azerbaijan","Baham adaları":"Bahamas","Banqladeş":"Bangladesh","Barbados":"Barbados","Belarus":"Belarus","Beliz":"Belize","Belçika":"Belgium","Benin":"Benin","Boliviya":"Bolivia","Bolqarıstan":"Bulgaria","Bosniya və Herseqovina":"Bosnia and Herzegovina","Botsvana":"Botswana","Braziliya":"Brazil","Bruney":"Brunei","Burkina Faso":"Burkina Faso","Burundi":"Burundi","Butan":"Bhutan","Böyük Britaniya":"United Kingdom","BƏƏ":"UAE","Bəhreyn":"Bahrain","Cibuti":"Djibouti","Cənub Afrika":"South Africa","Cənubi Koreya":"South Korea","Cənubi Sudan":"South Sudan","Danimarka":"Denmark","Dominika":"Dominica","Dominikan Respublikası":"Dominican Republic","Efiopiya":"Ethiopia","Ekvador":"Ecuador","Ekvatorial Qvineya":"Equatorial Guinea","Eritreya":"Eritrea","Estoniya":"Estonia","Esvatini":"Eswatini","Fici":"Fiji","Filippin":"Philippines","Finlandiya":"Finland","Gürcüstan":"Georgia","Haiti":"Haiti","Hindistan":"India","Honduras":"Honduras","Kabo-Verde":"Cape Verde","Kamboca":"Cambodia","Kamerun":"Cameroon","Kanada":"Canada","Keniya":"Kenya","Kipr":"Cyprus","Kiribati":"Kiribati","Komor adaları":"Comoros","Konqo - Brazzavil":"Congo","Konqo - Kinşasa":"DR Congo","Kosovo":"Kosovo","Kosta Rika":"Costa Rica","Kotd’ivuar":"Côte d’Ivoire","Kuba":"Cuba","Küveyt":"Kuwait","Laos":"Laos","Latviya":"Latvia","Lesoto":"Lesotho","Liberiya":"Liberia","Litva":"Lithuania","Livan":"Lebanon","Liviya":"Libya","Lixtenşteyn":"Liechtenstein","Lüksemburq":"Luxembourg","Madaqaskar":"Madagascar","Malavi":"Malawi","Malayziya":"Malaysia","Maldiv adaları":"Maldives","Mali":"Mali","Malta":"Malta","Marşal adaları":"Marshall Islands","Mavriki":"Mauritius","Mavritaniya":"Mauritania","Meksika":"Mexico","Mikroneziya":"Micronesia","Misir":"Egypt","Moldova":"Moldova","Monako":"Monaco","Monqolustan":"Mongolia","Monteneqro":"Montenegro","Mozambik":"Mozambique","Myanma":"Myanmar (Burma)","Mərakeş":"Morocco","Mərkəzi Afrika Respublikası":"Central African Republic","Namibiya":"Namibia","Nauru":"Nauru","Nepal":"Nepal","Niger":"Niger","Nigeriya":"Nigeria","Nikaraqua":"Nicaragua","Norveç":"Norway","Oman":"Oman","Pakistan":"Pakistan","Palau":"Palau","Panama":"Panama","Papua-Yeni Qvineya":"Papua New Guinea","Paraqvay":"Paraguay","Peru":"Peru","Polşa":"Poland","Qabon":"Gabon","Qambiya":"Gambia","Qana":"Ghana","Qayana":"Guyana","Qazaxıstan":"Kazakhstan","Qrenada":"Grenada","Qvatemala":"Guatemala","Qvineya":"Guinea","Qvineya-Bisau":"Guinea-Bissau","Qırğızıstan":"Kyrgyzstan","Qərbi Sahara":"Western Sahara","Qətər":"Qatar","Ruanda":"Rwanda","Rumıniya":"Romania","Salvador":"El Salvador","Samoa":"Samoa","San-Marino":"San Marino","San-Tome və Prinsipi":"São Tomé and Príncipe","Seneqal":"Senegal","Sent-Kits və Nevis":"St. Kitts and Nevis","Sent-Lusiya":"St. Lucia","Sent-Vinsent və Qrenadinlər":"St. Vincent and Grenadines","Serbiya":"Serbia","Seyşel adaları":"Seychelles","Sinqapur":"Singapore","Slovakiya":"Slovakia","Sloveniya":"Slovenia","Solomon adaları":"Solomon Islands","Somali":"Somalia","Sudan":"Sudan","Surinam":"Suriname","Suriya":"Syria","Syerra-Leone":"Sierra Leone","Səudiyyə Ərəbistanı":"Saudi Arabia","Tacikistan":"Tajikistan","Tailand":"Thailand","Tanzaniya":"Tanzania","Tayvan":"Taiwan","Tonqa":"Tonga","Toqo":"Togo","Trinidad və Tobaqo":"Trinidad and Tobago","Tunis":"Tunisia","Türkiyə":"Turkey","Türkmənistan":"Turkmenistan","Ukrayna":"Ukraine","Uqanda":"Uganda","Uruqvay":"Uruguay","Vanuatu":"Vanuatu","Venesuela":"Venezuela","Vyetnam":"Vietnam","Xorvatiya":"Croatia","Yamayka":"Jamaica","Yaponiya":"Japan","Yeni Zelandiya":"New Zealand","Yunanıstan":"Greece","Yəmən":"Yemen","Zambiya":"Zambia","Zimbabve":"Zimbabwe","Çad":"Chad","Çexiya":"Czechia","Çili":"Chile","Çin":"China","Özbəkistan":"Uzbekistan","İndoneziya":"Indonesia","İordaniya":"Jordan","İran":"Iran","İraq":"Iraq","İrlandiya":"Ireland","İslandiya":"Iceland","İsrail":"Israel","İsveç":"Sweden","İsveçrə":"Switzerland","Şimali Koreya":"North Korea","Şimali Makedoniya":"North Macedonia","Şri-Lanka":"Sri Lanka","Şərqi Timor":"Timor-Leste","Əfqanıstan":"Afghanistan","Əlcəzair":"Algeria"}; for (const p of w.prov) if (p[1] === 'AZE' && P[p[0]]) p[0] = P[p[0]]; for (const x of e.eras) for (const l of x.l) l[0] = l[0].startsWith('Tayfalar: ') ? 'Tribes: ' + (N[l[0].slice(10)] || l[0].slice(10)) : N[l[0]] || l[0]; };
{ document.documentElement.lang = 'en'; document.title = 'Map of Fate'; const A = {"Dünya xəritəsi":"World map","Adi sürət":"Normal speed","Sürətli":"Fast","Yaxınlaşdır":"Zoom in","Uzaqlaşdır":"Zoom out","Ölkəmə qayıt":"Back to my country","Səsi aç və ya bağla":"Sound on or off","Bələdçi":"Guide","Döyüş meydanı":"Battlefield"}; for (const x of document.querySelectorAll('[aria-label]')) { const t = A[x.getAttribute('aria-label')]; if (t) x.setAttribute('aria-label', t); } const h = document.querySelector('#top h1'), l = document.getElementById('load'); if (h) h.textContent = 'Map of Fate'; if (l) l.textContent = 'Loading the map…'; }

/* engine.js */
// Strateji mühərrik: dövrlər, vilayətlər, ordu, pul, oflayn artım.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const NOW = 2026;
/* Texnika: from–to illəri. price — müasir miqyasda mln $ (dövrə görə əmsala vurulur).
   h dözüm, ds piyadaya, dh zirehə, da havaya zərbə, r mənzil, v sürət. */
const TYPES = {
  inf: { name: 'Infantry', cat: 'inf', h: 1, ds: 1, dh: .4, da: .04, r: 120, v: 34 },
  arc: { name: 'Archers', cat: 'art', to: 1550, price: 1, weeks: 3, h: .5, ds: 1.6, dh: .7, da: 0, r: 170, v: 34, g: 'arc' },
  cav: { name: 'Cavalry', cat: 'arm', to: 1930, price: 1.5, weeks: 4, h: 1.1, ds: 1.4, dh: .7, da: 0, r: 26, v: 84, g: 'cav' },
  ele: { name: 'War elephant', cat: 'arm', to: 1500, price: 3, weeks: 8, h: 2, ds: 1.1, dh: 1.2, da: 0, r: 28, v: 42, g: 'ele' },
  cat: { name: 'Catapult', cat: 'art', to: 1450, price: 3, weeks: 5, h: .3, ds: 1.1, dh: .8, da: 0, r: 430, v: 28, g: 'cat' },
  can: { name: 'Cannon', cat: 'art', from: 1400, to: 1890, price: 4, weeks: 6, h: .35, ds: 1.2, dh: 1, da: 0, r: 500, v: 32, g: 'can' },
  // sp: rəqiblərin standart ordusuna düşmür, zavoddan və ya xaricdən seçib alınır
  chr: { name: 'Chariot', cat: 'arm', to: 1, price: 2, weeks: 4, h: 1, ds: 1.5, dh: .6, da: 0, r: 60, v: 78, g: 'chr', sp: 1 },
  kni: { name: 'Armoured knight', cat: 'arm', from: 900, to: 1550, price: 4, weeks: 7, h: 1.7, ds: 1.5, dh: 1, da: 0, r: 26, v: 70, g: 'cav', sp: 1 },
  tre: { name: 'Trebuchet', cat: 'art', from: 1100, to: 1480, price: 5, weeks: 6, h: .3, ds: 1.3, dh: .9, da: 0, r: 520, v: 24, g: 'cat', sp: 1 },
  bmb: { name: 'Giant siege cannon', cat: 'art', from: 1420, to: 1650, price: 12, weeks: 10, h: .4, ds: 1.4, dh: 1.2, da: 0, r: 580, v: 22, g: 'can', sp: 1 },
  krk: { name: 'Congreve rocket', cat: 'art', x: 'rk', from: 1805, to: 1870, price: 3, weeks: 4, h: .3, ds: 1.5, dh: .5, da: 0, r: 640, v: 36, g: 'rkt', sp: 1 },
  mor: { name: 'Mortar', cat: 'art', from: 1915, price: 1, weeks: 2, h: .5, ds: 1.4, dh: .4, da: 0, r: 380, v: 34, g: 'mor', sp: 1 },
  spg: { name: 'Self-propelled howitzer', cat: 'art', from: 1942, price: 9, weeks: 8, h: .8, ds: 1.4, dh: 1, da: 0, r: 640, v: 56, g: 'spg', sp: 1 },
  bal: { name: 'Ballistic missile', cat: 'art', x: 'rk', from: 1944, price: 20, weeks: 8, h: .3, ds: 1.6, dh: 1.2, da: 0, r: 900, v: 40, g: 'rkt' },
  crm: { name: 'Cruise missile', cat: 'art', x: 'rk', from: 1980, price: 25, weeks: 9, h: .3, ds: 1.3, dh: 1.9, da: 0, r: 860, v: 44, g: 'rkt', sp: 1 },
  hyp: { name: 'Hypersonic missile', cat: 'art', x: 'rk', by: 'RUS CHN', from: 2019, price: 60, weeks: 14, h: .4, ds: 1.8, dh: 2.2, da: 0, r: 1000, v: 44, g: 'rkt', sp: 1 },
  mg: { name: 'Machine gun', cat: 'art', from: 1885, price: 1, weeks: 2, h: .6, ds: 2, dh: .3, da: .5, r: 175, v: 30, g: 'mg' },
  how: { name: 'Howitzer', cat: 'art', from: 1890, price: 5, weeks: 6, h: .35, ds: 1.25, dh: .8, da: 0, r: 620, v: 38, g: 'can' },
  mlr: { name: 'Rocket artillery', cat: 'art', from: 1941, price: 6, weeks: 7, h: .3, ds: 1.6, dh: .6, da: 0, r: 680, v: 48, g: 'mlr' },
  atg: { name: 'Anti-tank missile', cat: 'art', from: 1936, price: 2, weeks: 3, h: .6, ds: .4, dh: 3.6, da: 0, r: 260, v: 34, g: 'can' },
  tk1: { name: 'Early tank', cat: 'arm', from: 1916, to: 1934, price: 4, weeks: 8, h: 1.6, ds: 1, dh: 1, da: 0, r: 125, v: 28, g: 'tank', hard: 1 },
  aca: { name: 'Armoured car', cat: 'arm', from: 1915, to: 1964, price: 2, weeks: 4, h: 1, ds: 1.4, dh: .5, da: .1, r: 140, v: 78, g: 'ifv', hard: 1 },
  tk2: { name: 'Medium tank', cat: 'arm', from: 1935, to: 1959, price: 6, weeks: 8, h: 1.5, ds: 1, dh: 1.3, da: 0, r: 155, v: 58, g: 'tank', hard: 1 },
  tk3: { name: 'Main battle tank', cat: 'arm', from: 1960, price: 8, weeks: 8, h: 1.5, ds: 1, dh: 1.5, da: 0, r: 175, v: 64, g: 'tank', hard: 1 },
  ifv: { name: 'Infantry fighting vehicle', cat: 'arm', from: 1965, price: 3, weeks: 5, h: 1.1, ds: 1.4, dh: .7, da: .2, r: 150, v: 74, g: 'ifv', hard: 1 },
  aag: { name: 'Anti-aircraft gun', cat: 'aa', from: 1915, to: 1970, price: 4, weeks: 5, h: .6, ds: .7, dh: .6, da: 3, r: 260, v: 26, g: 'aag' },
  sam: { name: 'SAM system', cat: 'aa', from: 1965, price: 60, weeks: 10, h: .5, ds: 0, dh: 0, da: 3.5, r: 440, v: 26, g: 'sam' },
  mpd: { name: 'Portable SAM', cat: 'aa', from: 1968, price: 2, weeks: 3, h: .5, ds: .1, dh: .1, da: 3, r: 240, v: 34, g: 'mpd', sp: 1 },
  pl1: { name: 'Biplane', cat: 'air', from: 1915, to: 1934, price: 5, weeks: 6, h: .6, ds: 1.4, dh: .8, da: 1.2, r: 90, v: 150, g: 'plane', air: 1 },
  pl2: { name: 'Propeller fighter', cat: 'air', from: 1935, to: 1954, price: 12, weeks: 7, h: .6, ds: 1.3, dh: 1.2, da: 1.6, r: 100, v: 190, g: 'plane', air: 1 },
  bom: { name: 'Bomber', cat: 'air', from: 1936, price: 60, weeks: 12, h: .8, ds: 2, dh: 1.6, da: .2, r: 70, v: 150, g: 'plane', air: 1 },
  jet: { name: 'Jet fighter', cat: 'air', from: 1950, price: 45, weeks: 12, h: .6, ds: 1.3, dh: 1.6, da: 1.8, r: 150, v: 230, g: 'jet', air: 1 },
  stl: { name: 'Stealth fighter', cat: 'air', by: 'USA CHN RUS', from: 2005, price: 110, weeks: 16, h: .9, ds: 1.4, dh: 1.9, da: 2.4, r: 190, v: 250, g: 'jet', air: 1, sp: 1 },
  hel: { name: 'Attack helicopter', cat: 'air', from: 1965, price: 25, weeks: 9, h: .7, ds: 1.2, dh: 1.9, da: .3, r: 170, v: 120, g: 'hel', air: 1 },
  uav: { name: 'Combat drone', cat: 'uav', from: 2005, price: 5, weeks: 3, h: .4, ds: 1.4, dh: 2, da: 0, r: 200, v: 100, g: 'uav', air: 1 },
  kam: { name: 'Kamikaze drone', cat: 'uav', by: 'IRN TUR ISR USA CHN POL UKR', from: 2015, price: 1, weeks: 2, h: .3, ds: 1.3, dh: 2.4, da: 0, r: 130, v: 130, g: 'uav', air: 1, sp: 1 },
  gal: { name: 'Galley', cat: 'sea', to: 1600, price: 15, weeks: 10, lift: 150 }, sai: { name: 'Sailing warship', cat: 'sea', from: 1450, to: 1870, price: 30, weeks: 16, lift: 350 },
  iro: { name: 'Ironclad', cat: 'sea', from: 1865, to: 1920, price: 60, weeks: 24, lift: 600 }, des: { name: 'Destroyer', cat: 'sea', from: 1905, price: 300, weeks: 30, lift: 400 },
  sub: { name: 'Submarine', cat: 'sea', from: 1905, price: 250, weeks: 28, sp: 1 }, car: { name: 'Aircraft carrier', cat: 'sea', from: 1922, price: 3000, weeks: 60, lift: 5000, sp: 1 },
  lst: { name: 'Landing ship', cat: 'sea', from: 1938, price: 120, weeks: 20, lift: 1500 }
};
const CATS = { inf: 'Infantry', arm: 'Armour and cavalry', art: 'Artillery', aa: 'Air defence', air: 'Aviation', uav: 'Drones', sea: 'Navy' };
const avail = (t, y) => t.price && (t.from ?? -9999) <= y && (t.to ?? 9999) >= y;
// köhnəlmiş silah: ucuzdur, amma müasir döyüşdə zəifdir
const age = (k, y) => { const to = TYPES[k].to; return to === undefined || y <= to ? 1 : clamp(.8 - (y - to) / 200, .2, .8); };
const grpOf = k => TYPES[k].x || TYPES[k].cat;
const infName = y => y < 1500 ? 'Spearmen' : y < 1850 ? 'Musketeers' : 'Infantry';
const infRange = y => y < 1500 ? 24 : y < 1850 ? 85 : 120;

// Yaxın qonşuların vilayət adları azərbaycanca
const PN = Object.fromEntries(Object.entries({
  IRN: 'Gilan=Gilan|Kohgiluyeh and Buyer Ahmad=Kohgiluyeh and Buyer Ahmad|Qazvin=Qazvin|Chahar Mahall and Bakhtiari=Chahar Mahall and Bakhtiari|Ardebil=Ardebil|Ilam=Ilam|Golestan=Golestan|Hamadan=Hamadan|Zanjan=Zanjan|Kermanshah=Kermanshah|North Khorasan=North Khorasan|Mazandaran=Mazandaran|Bushehr=Bushehr|Markazi=Markazi|Kordestan=Kordestan|Lorestan=Lorestan|Tehran=Tehran|West Azarbaijan=West Azerbaijan|East Azarbaijan=East Azerbaijan (Tabriz)|Khuzestan=Khuzestan|Hormozgan=Hormozgan|South Khorasan=South Khorasan|Semnan=Semnan|Esfahan=Isfahan|Yazd=Yazd|Razavi Khorasan=Razavi Khorasan|Fars=Fars|Sistan and Baluchestan=Sistan and Baluchestan|Kerman=Kerman',
  TUR: 'Elazig=Elazig|Sanliurfa=Sanliurfa|Kirklareli=Kirklareli|Aydin=Aydin|Nigde=Nigde|Izmir=Izmir|Eskisehir=Eskisehir|Agri=Agri|Diyarbakir=Diyarbakir|Kinkkale=Kırıkkale|Istanbul=Istanbul|Erzurum=Erzurum',
  GEO: 'Guria=Guria|Ajaria=Ajaria|Racha-Lechkhumi-Kvemo Svaneti=Racha-Lechkhumi-Kvemo Svaneti|Shida Kartli=Shida Kartli|Imereti=Imereti|Tbilisi=Tbilisi|Samtskhe-Javakheti=Samtskhe-Javakheti|Mtskheta-Mtianeti=Mtskheta-Mtianeti|Samegrelo-Zemo Svaneti=Samegrelo-Zemo Svaneti|Abkhazia=Abkhazia|Kakheti=Kakheti',
  ARM: 'Erevan=Yerevan|Shirak=Shirak|Syunik=Syunik|Aragatsotn=Aragatsotn|Gegharkunik=Gegharkunik|Tavush=Tavush',
  RUS: 'Dagestan=Dagestan|North Ossetia=North Ossetia|Moskovskaya=Moscow Oblast|City of St. Petersburg=City of St. Petersburg|Kalmyk=Kalmyk|Maga Buryatdan=Magadan|Astrakhan\'=Astrakhan|Bashkortostan=Bashkortostan|Stavropol\'=Stavropol|Krasnodar=Krasnodar|Tyumen\'=Tyumen|Perm\'=Perm|Yaroslavl\'=Yaroslavl|Ul\'yanovsk=Ulyanovsk|Arkhangel\'sk=Arkhangelsk|Khabarovsk=Khabarovsk|Sakha (Yakutia)=Sakha (Yakutia)|Chelyabinsk=Chelyabinsk|Rostov=Rostov',
  IRQ: 'Baghdad=Baghdad|Arbil=Arbil|At-Ta\'mim=Kirkuk|Karbala\'=Karbala|Al-Basrah=Al-Basrah|Ninawa=Mosul (Nineveh)|An-Najaf=An-Najaf|Dihok=Dihok|As-Sulaymaniyah=As-Sulaymaniyah', UZB: 'Samarkand=Samarkand|Tashkent=Tashkent|Bukhoro=Bukhara|Khorezm=Khorezm|Ferghana=Ferghana'
}).map(([c, t]) => [c, Object.fromEntries(t.split('|').map(x => x.split('=')))]));

const Engine = (() => {
  let WD = null, ER = null, S = null, SC = null, log = () => { };
  const BYI = Object.fromEntries(DATA.map(r => [r[1], r]));
  const NUKE = { USA: 5042, RUS: 5420, GBR: 225, FRA: 370, CHN: 620, IND: 190, PAK: 170, PRK: 60, ISR: 90 }; // SIPRI 2026
  const BLOCS = [['NATO', 'USA CAN GBR FRA DEU ITA ESP PRT NLD BEL LUX DNK NOR ISL TUR GRC POL CZE SVK HUN ROU BGR HRV SVN ALB MNE MKD EST LVA LTU FIN SWE'], ['CSTO', 'RUS BLR KAZ KGZ TJK'], ['Gulf Council', 'SAU ARE KWT QAT BHR OMN'],
    ['Shusha Declaration', 'AZE TUR'], ['US–Japan', 'USA JPN'], ['US–South Korea', 'USA KOR'], ['US–Philippines', 'USA PHL'], ['ANZUS', 'USA AUS'], ['China–North Korea', 'CHN PRK'], ['Russia–North Korea', 'RUS PRK'], ['Saudi Arabia–Pakistan', 'SAU PAK']].map(([n, s]) => [n, s.split(' ')]);
  const TENSE = [['AZE', 'ARM', -55], ['RUS', 'UKR', -80], ['IND', 'PAK', -65], ['PRK', 'KOR', -70], ['IRN', 'ISR', -80], ['IRN', 'USA', -65], ['DZA', 'MAR', -45], ['RUS', 'GEO', -45], ['ETH', 'ERI', -45], ['CHN', 'TWN', -55], ['SRB', 'XKX', -50], ['PRK', 'USA', -60]];
  const MOUNT = new Set('NPL BTN CHE AFG TJK KGZ AND ARM GEO IRN TUR AZE LBN YEM ETH PER BOL ECU CHL COL AUT MNE ALB BIH XKX MKD GRC NOR LSO TWN SVN PRK'.split(' '));
  const CAPS = { TUR: y => y < 1923 ? 'Istanbul' : 'Ankara', IRN: y => y < 0 ? 'Fars' : y < 1600 ? 'East Azarbaijan' : y < 1780 ? 'Esfahan' : 'Tehran', RUS: y => y > 1712 && y < 1918 ? 'St. Petersburg' : 'Moskva', UZB: () => 'Samarkand', IND: () => 'Delhi', ITA: () => 'Roma' };
  const STATE = { 'Khiva Khanate': 'Khorezm', 'Bukhara Khanate': 'Bukhoro', 'Kazan Khanate': 'Kazan' };
  const T = i => S.p[i];
  function init(w, e, tw) {
    TD = Array.isArray(tw) ? tw : null; if (typeof enFix === 'function') enFix(w, e, tw); // ingilis versiyasında adlar
    WD = w; ER = e; for (const p of w.prov) { const z = PN[p[1]]?.[p[0]]; if (z) { p.en = p[0]; p[0] = z; } }
    e.dec = e.eras.map(x => { const a = []; for (const t of x.o.split(' ')) { const [v, n] = t.split('*'); for (let k = n ? parseInt(n, 36) : 1; k--;) a.push(parseInt(v, 36)); } return a; });
  }
  const era = y => { let i = 0; while (i < ER.years.length - 1 && ER.years[i + 1] <= y) i++; return i; };
  // Verilmiş ilin dünyası (sabit hissə): kim harada, əhali, ÜDM, ordu
  const cache = {};
  // bir rayonla başlanğıc: həmin vilayət ana ölkədən ayrılıb yeni dövlət olur. reg: {p: vilayət, t: 1 = qəsəbə}
  /* qəsəbə rayonun içindədir: rayon 5 yerə bölünür, biri sizindir. S.tw = {p, k: rayonun sizdə olan payı, s: ilk qəsəbə, w: növbəti birləşdirmə həftəsi} */
  const TOWN = .35, TWS = (1 - TOWN) / 4, TWG = ['Centre', 'North', 'South', 'East', 'West'], TWA = { 'Baku': 'Sabunchu,Binagadi,Lokbatan,Mardakan,Buzovna', 'Quba': 'Red Town,Gonagkend,Khinalug,Rustov,Zardabi', 'Shaki': 'Kish,Bash Goynuk,Okhud,Boyuk Dahna,Bash Kungut', 'Lankaran': 'Liman,Haftoni,Garmatuk,Ashaghi Nuvadi,Vel', 'Nakhchivan': 'Babek,Jahri,Nehram,Shikhmahmud,Garachug', 'Tovuz': 'Govlar,Ashaghi Gushchu,Duz Gyrykhly,Bozalganly,Asrik Jyrdakhan', 'Jalilabad': 'Goytapa,Uzuntapa,Privolnoye,Alar,Uchtapa' };
  // real qəsəbələr towns.json-dan gəlir: [ad, uzunluq, en, əhali]; siyahı 5-dən azdırsa, tərəf adı ilə tamamlanır
  let TD = null; const townOf = (p, i) => TD?.[p]?.[i];
  const towns = p => { const h = P(p)[1] === 'AZE' && TWA[P(p)[0]] ? TWA[P(p)[0]].split(',') : [], u = new Set(); return TWG.map((d, i) => { const n = townOf(p, i)?.[0] || h[i], r = n && !u.has(n) ? n : `${P(p)[0]} ${d}`; u.add(r); return r; }); };
  const twnN = (k = S.tw?.k) => k >= .9999 ? 5 : clamp(1 + Math.floor((k - TOWN) / TWS + 1e-6), 1, 5), twnL = s => [s, ...[0, 1, 2, 3, 4].filter(i => i !== s)];
  function twnInfo() { const t = S.tw; if (!t || S.own[t.p] !== S.me) return null; const N = towns(t.p), O = twnL(t.s || 0), n = twnN(), cost = SC.pol[S.me].val * .12 * n, wait = Math.max(0, (t.w || 0) - S.week); return { p: t.p, n, have: O.slice(0, n).map(i => N[i]), ix: O.slice(0, n), next: N[O[n]], cost, wait, no: wait ? `Wait ${PL(wait, 'weeks')} for the next settlement` : S.m.cash < cost ? NO : '' }; }
  function twnTake() { const x = twnInfo(); if (!x) return 'The whole district is already yours'; if (x.no) return x.no; if (!pay(x.cost)) return NO; const lost = Math.floor(S.m.men * .02); S.m.men -= lost; trim(); S.tw.w = S.week + 4; twnUp(TOWN + TWS * x.n); return ''; }
  function twnUp(k) { const t = S.tw, a = twnN(), N = towns(t.p), O = twnL(t.s || 0); t.k = k; for (let i = a; i < twnN(); i++) news(`${N[O[i]]} joined you`, 1); if (t.k >= .9999) { news(`The whole ${P(t.p)[0]} district is yours: all settlements are united`, 1); S.tw = null; } }
  function scenario(y, reg) {
    if (!reg) return scenario0(y); const key = `${y}:${reg.p}:${reg.t}:${reg.s}`; if (cache[key]) return cache[key];
    const B = scenario0(y), pol = B.pol.slice(), own = B.own.slice(), n = pol.length, o = own[reg.p], a = pol[o], k = reg.t ? TOWN : 1, sm = clamp(B.pp[reg.p] / a.pr.reduce((s, i) => s + B.pp[i], 0), 0, 1), sv = clamp(B.pg[reg.p] / a.pr.reduce((s, i) => s + B.pg[i], 0), 0, 1), up = a.pr.length > 1 ? 1.5 : 1;
    const q = { name: reg.t ? reg.s === undefined ? P(reg.p)[0] + ' settlement' : towns(reg.p)[reg.s] : P(reg.p)[0], par: o, iso: 'xxx', reg: 1, tribe: false, est: 'gms', pr: [reg.p], cap: reg.p, i: n, pop: B.pp[reg.p] * k, core: B.pp[reg.p], gdp: B.pg[reg.p] * k, mil: Math.max(150, a.mil * sm * up * k), val: Math.max(.003, a.val * sv * up * k), q: a.q };
    const pr = a.pr.filter(i => i !== reg.p); pol[o] = { ...a, pr, pop: a.pop - B.pp[reg.p], gdp: a.gdp - B.pg[reg.p], mil: Math.max(60, a.mil * (1 - sm)), val: Math.max(.003, a.val * (1 - sv)), cap: a.cap === reg.p && pr.length ? pr.slice().sort((x, z) => B.pp[z] - B.pp[x])[0] : a.cap };
    own[reg.p] = n; pol.push(q); return cache[key] = { ...B, pol, own };
  }
  function scenario0(y) {
    if (cache[y]) return cache[y];
    const P = WD.prov, n = P.length, mod = y >= 2020, k = era(y), pol = [], own = [], pp = new Float64Array(n), pg = new Float64Array(n);
    if (mod) { const ix = {}; for (const p of P) { if (!(p[1] in ix)) { ix[p[1]] = pol.length; const r = BYI[p[1]]; pol.push({ name: r ? r[3] : 'Western Sahara', iso: p[1], r }); } own.push(ix[p[1]]); } }
    else { ER.eras[k].l.forEach(l => pol.push({ name: l[0], iso: l[1], mil: l[2] || 0, tribe: l[0].startsWith('Tribes') })); own.push(...ER.dec[k]); }
    const Y = ER.years, stat = (c, j) => { // illər arası interpolyasiya
      const s = ER.stat[c], r = BYI[c], cur = r ? r[4] / 1e3 : 600, cg = r ? r[5] * 1e6 / r[4] : 2000;
      if (mod) return j ? cg : cur; const a = s[k][j], last = k === Y.length - 1, b = last ? (j ? a * 1.6 : cur) : s[k + 1][j], y1 = last ? NOW : Y[k + 1]; return a + (b - a) * clamp((y - Y[k]) / (y1 - Y[k]), 0, 1);
    };
    const memo = {}; P.forEach((p, i) => { const m = memo[p[1]] ??= [stat(p[1], 0), stat(p[1], 1)]; pp[i] = Math.max(300, m[0] * 1e3 * p[5]); pg[i] = pp[i] * m[1] / 1e6; });
    pol.forEach(q => Object.assign(q, { pr: [], pop: 0, gdp: 0, core: 0 }));
    own.forEach((o, i) => { const q = pol[o]; q.pr.push(i); q.pop += pp[i]; q.gdp += pg[i]; q.core += pp[i] * (P[i][1] === q.iso ? 1 : .4); });
    const mr = y < 0 ? .012 : y < 500 ? .01 : y < 1900 ? .0085 : y < 1939 ? .008 : y < 1947 ? .03 : .007, sr = y < 1500 ? .035 : y < 1900 ? .03 : y < 1939 ? .045 : y < 1947 ? .25 : .035;
    let ts = 0, tm = 0;
    pol.forEach((q, i) => {
      if (mod) { q.mil = q.r?.[6] >= 300 && !q.r[11].includes('m') ? q.r[6] : q.r?.[6] > 300 ? q.r[6] : Math.max(60, q.pop * .003); q.val = Math.max(1, q.r ? q.r[7] : 60); q.est = q.r ? q.r[11] : 'gms'; }
      else { q.est = q.mil ? 'gs' : 'gms'; if (!q.mil) { const v = q.core * mr * (q.tribe ? 1.1 : 1); q.mil = v > 200 ? v : 90 + v * .55; } q.val = Math.max(.02, q.gdp * sr * (q.tribe ? .35 : 1)); }
      ts += q.val; tm += q.mil;
      const nm = STATE[q.name] || CAPS[q.iso]?.(y), own1 = q.pr.filter(p => P[p][1] === q.iso);
      q.cap = q.pr.find(p => nm && (STATE[q.name] || P[p][1] === q.iso) && cityName(P[p]).includes(nm)) ?? own1.find(p => P[p][7]) ?? (own1.length ? own1 : q.pr).slice().sort((a, b) => pp[b] - pp[a])[0];
      q.i = i;
    });
    const ref = mod ? .06 : ts / tm * .56, ps = ref / .06;
    for (const q of pol) q.q = clamp(Math.sqrt(q.val / q.mil / ref), .45, 3) * (q.tribe ? .8 : 1);
    return cache[y] = { y, pol, own, pp, pg, ps, ref, mod, src: mod ? NOW : Y[k] };
  }
  const cityName = p => p.en ?? p[0];
  const types = y => Object.keys(TYPES).filter(k => k !== 'inf' && avail(TYPES[k], y));
  const SHARE = { arm: .36, art: .26, air: .2, aa: .1, uav: .08, rk: .08 };
  function arsenal(val, q, y, ps) { // pul dəyərindən texnika sayı
    const by = {}, o = {}; for (const k of types(y)) if (TYPES[k].cat !== 'sea' && !TYPES[k].sp) (by[grpOf(k)] ??= []).push(k);
    const tot = Object.keys(by).reduce((s, c) => s + SHARE[c], 0) || 1;
    for (const c in by) for (const k of by[c]) { const n = Math.floor(val * SHARE[c] / tot / by[c].length / (TYPES[k].price * ps * q * q)); if (n > 0) o[k] = n; }
    return o;
  }
  const year = () => { const y = S.y + Math.floor(S.week / 52); return y; };
  const eqOf = inv => { let s = 0; for (const k in inv) if (TYPES[k].cat !== 'sea') s += (inv[k].n ?? inv[k]) * TYPES[k].price * 10 * (S ? age(k, year()) : 1); return s; };

  const newM = q => ({ cash: q.val * .6, share: clamp(q.val / q.gdp * 100, .5, 30), g: 1, q: q.q, men: Math.round(q.mil), ql: 1, mor: 80, inv: {}, wnd: [], ord: [], auto: {}, bl: { fab: 0, kaz: 0, aka: 0, hos: 0, tur: 0, sen: 0, qal: 0 }, loan: 0, ad: 0, mod: { inf: 0, arm: 0, art: 0, aa: 0, air: 0, uav: 0 }, coh: [], quest: 0, bx: 0 });
  // məğlubiyyətdən sonra eyni dünyada bir rayonla davam etmək
  function reborn(p, t, s = 0) {
    const old = S.me, reg = t ? { p, t: 1, s } : { p, t: 0 }; if (S.over !== 'lost') return 'Your country has not been defeated yet'; const wasReg = !!S.reg; SC = scenario(S.y, reg); const me = SC.pol.length - 1, q = SC.pol[me], z = { men: q.mil, val: q.val, q: q.q, rel: 0, mor: 80, alive: 1 }; if (wasReg) S.p[me] = z; else { S.p.push(z); T(old).alive = 0; }
    delete S.nm; S.cp = {}; S.hs = []; S.wc = {}; S.gd = {}; S.nof = {}; S.me = me; S.reg = reg; S.tw = t ? { p, k: TOWN, s } : null; S.w0 = S.week; S.own[p] = me; delete S.integ[p]; delete S.forts[p]; S.fc = {}; S.lk = {}; S.lkn = 0; S.city = {}; cv++; S.brk = {}; S.lf = []; S.pw = {}; S.bm = {}; S.dep = S.dmv = null; S.bun = {}; S.hits = {}; S.sh = null; S.tx = {}; S.au = {}; S.rb = {}; S.rc = {}; S.st = {}; S.mv = []; S.ev = null; S.pacts = []; S.vas = []; S.env = {}; S.lord = S.dm = S.of = null; S.trade = []; S.drain = {}; S.im = {}; S.agg = 0; S.over = ''; S.seen = 0; S.wars = S.wars.filter(w => w.a !== old && w.d !== old && w.a !== me && w.d !== me); for (const k in S.truce) if (k.split('_').includes(String(me))) delete S.truce[k]; S.p.forEach(x => x.rel = 0);
    delete S.cap; delete S.caps; S.m = newM(q); S.m.bx = S.week; const a = arsenal(q.val, q.q, year(), SC.ps); for (const k in a) S.m.inv[k] = { n: a[k], d: 0 }; news(`${q.name} declared independence`, 1); return '';
  }
  function start(y, me, reg, el = 1) {
    SC = scenario(y, reg); if (reg) me = SC.pol.length - 1; const q = SC.pol[me];
    S = { v: 2, y, me, week: 0, rb: {}, rc: {}, seed: 7919 * (me + 1) + Math.abs(y), own: SC.own.slice(), integ: {}, forts: {}, site: {}, sn: {}, st: {}, mv: [], dev: {}, drain: {}, p: SC.pol.map((q, i) => { const k = i === me ? 1 : 1 + .25 * (el - 1); return { men: q.mil * k, val: q.val * k, ai: k, q: q.q, rel: 0, mor: 80, alive: 1 }; }), wars: [], news: [], pacts: [], trade: [], truce: {}, agg: 0, won: 0, ev: null, over: '', at: Date.now(), im: {}, vas: [], env: {}, lord: null, dm: null, of: null, av: {}, ap: [], w0: 0, el, gr: 0, ...(reg ? { reg, tw: reg.t ? { p: reg.p, k: TOWN, s: reg.s || 0 } : null } : {}),
      m: newM(q) };
    const a = arsenal(q.val, q.q, y, SC.ps); for (const k in a) S.m.inv[k] = { n: a[k], d: 0 };
    const sea = seaK(y); if (sea && !reg && q.pr.some(p => WD.prov[p][6])) S.m.inv[sea] = { n: Math.max(1, Math.round(q.val * .06 / (TYPES[sea].price * SC.ps * q.q * q.q))), d: 0 };
    if (SC.mod) { SC.pol.forEach((o, i) => { if (i !== me && treaty(i, me)) T(i).rel = 70; }); for (const [a, b, r] of TENSE) { if (q.iso === a) T(SC.pol.findIndex(x => x.iso === b)).rel = r; if (q.iso === b) T(SC.pol.findIndex(x => x.iso === a)).rel = r; } }
    return S;
  }
  // yadda saxlama: yalnız dəyişənlər
  const pack = () => { const { own, p, ...r } = S; return { ...r, p: p.map(x => [Math.round(x.men), +x.val.toPrecision(5), +x.q.toFixed(3), Math.round(x.rel), Math.round(x.mor), x.alive]), od: own.reduce((o, v, i) => (v !== SC.own[i] && o.push([i, v]), o), []) }; };
  const load = d => { SC = scenario(d.y, d.reg); const { od, ...r } = JSON.parse(JSON.stringify(d)); S = r; S.forts ??= {}; S.site ??= {}; S.sn ??= {}; S.st ??= {}; S.mv ??= []; S.im ??= {}; S.vas ??= []; S.env ??= {}; S.lord ??= null; S.dm ??= null; S.of ??= null; S.av ??= {}; S.ap ??= []; S.m.bx ??= S.week; S.rb ??= {}; S.rc ??= {}; S.own = SC.own.slice(); for (const [i, v] of od) S.own[i] = v; S.p = d.p.map(a => ({ men: a[0], val: a[1], q: a[2], rel: a[3], mor: a[4], alive: a[5] })); return S; };

  const nm = i => S && i === S.me && S.nm || SC.pol[i].name, P = i => WD.prov[i];
  // paytaxt: oyunçu köçürə bilər; itəndə müvəqqəti ən böyük vilayətə keçir
  const capOf = o => { if (o !== S.me) { const c = SC.pol[o].cap; return S.cp?.[o] === undefined || S.own[c] === o ? c : S.cp[o]; } const c = S.cap ?? SC.pol[o].cap; if (S.own[c] === o) return c; const e = (S.caps || []).find(p => S.own[p] === o); if (e !== undefined) return e; let b = -1; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o && (b < 0 || SC.pp[i] > SC.pp[b])) b = i; return b < 0 ? c : b; };
  const capCost = () => SC.pol[S.me].val * .1, capOrd = () => S.m.ord.find(o => o.cp !== undefined && !o.add);
  /* əlavə paytaxtlar: S.caps. Əsas paytaxtla birlikdə ən çoxu CAPN olur */
  const CAPN = 6, caps = () => { const c = capOf(S.me); return [...new Set([c, ...(S.caps || [])])].filter(p => S.own[p] === S.me); };
  const capAdds = () => S.m.ord.filter(o => o.cp !== undefined && o.add), capAddCost = () => capCost() * (caps().length + capAdds().length);
  function addCap(p) { if (S.own[p] !== S.me) return 'This province is not yours'; if (caps().includes(p)) return 'This is already a capital'; if (S.m.ord.some(o => o.cp === p)) return 'This is becoming a capital'; if (caps().length + capAdds().length >= CAPN) return `You can have at most ${PL(CAPN, 'capitals')}: remove one first`; if (S.ev?.p === p) return 'This province is under attack'; if (!pay(capAddCost())) return NO; S.m.ord.push({ cp: p, add: 1, w: 4, t: 4 }); return ''; }
  function mainCap(p) { const o = capOf(S.me); if (!caps().includes(p) || p === o) return 'This is not a capital'; S.caps = [o, ...(S.caps || []).filter(x => x !== p && x !== o)]; S.cap = p; news(`Main capital: ${P(p)[0]}`, 1); return ''; }
  function dropCap(p) { if (p === capOf(S.me)) return 'The main capital cannot be removed'; S.caps = (S.caps || []).filter(x => x !== p); return ''; }
  function moveCap(p) { if (S.own[p] !== S.me) return 'This province is not yours'; if (capOf(S.me) === p) return 'The capital is already here'; if ((S.caps || []).includes(p)) return mainCap(p); if (capOrd()) return 'The capital is already being moved'; if (S.m.ord.some(o => o.cp === p)) return 'This is becoming a capital'; if (S.ev?.p === p) return 'This province is under attack'; if (!pay(capCost())) return NO; S.m.ord.push({ cp: p, w: 4, t: 4 }); return ''; }
  const provs = o => { const a = []; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) a.push(i); return a; };
  const pk2 = (a, b) => a < b ? a + '_' + b : b + '_' + a; // S.brk[cüt] = ittifaqın pozulduğu müddətin sonu (həftə)
  let trC = null, trM = null; const bloc = (a, b) => { if (trC !== SC) { trC = SC; trM = new Map(); } const k = a * 4096 + b; let f = trM.get(k); if (f === undefined) { f = BLOCS.find(([, m]) => m.includes(SC.pol[a].iso) && m.includes(SC.pol[b].iso)) || null; trM.set(k, f); } return f; }; // müqavilələr dəyişmir: bir dəfə axtarılır
  const treaty = (a, b) => { if (!SC.mod) return null; const f = bloc(a, b); return f && !((S?.brk?.[pk2(a, b)] || 0) > S?.week) ? f[0] : null; };
  const allied = (a, b) => { if (a === b) return true; const o = a === S.me ? b : b === S.me ? a : -1; return o >= 0 ? S.pacts.includes(o) || !!vas(o) || (!!treaty(a, b) && T(o).rel >= 20) : !!treaty(a, b) || S.av[a] === b || S.av[b] === a || S.ap.some(([x, y]) => (x === a && y === b) || (x === b && y === a)); };
  const isLord = o => S.lord?.o === o;
  const twn = i => S.tw?.p === i && S.own[i] === S.me ? S.tw.k : 1;
  const pgdp = i => SC.pg[i] * twn(i) * (1 + .06 * (S.dev[i] || 0) + .1 * (S.site[i]?.seh || 0)) * (SC.own[i] === S.own[i] ? 1 : S.integ[i] ?? .3) * (S.rb?.[i] ? .3 : 1) * (S.tx?.[i] > S.week ? .5 : 1) * (S.au?.[i] ? .6 : 1) * Math.pow(S.hp?.[i] || 1, .7) * (1 + giB(i));
  /* ÜDM-ə yatırım: S.gi = {vilayət: qoyulan pul}. Qalıcıdır, amma eyni yerə qoyduqca hər dolların faydası azalır */
  const giB = i => S.gi?.[i] > 0 ? (Math.sqrt(1 + 12 * S.gi[i] / Math.max(1e-9, SC.pg[i])) - 1) / 2 : 0;
  const gdp = () => { let s = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === S.me) s += pgdp(i); for (const c of caps()) s += pgdp(c) * .1; return s * S.m.g * (1 + .03 * S.m.bl.sen); };
  /* əhali: S.wp dünya üzrə artım əmsalı, S.hp vilayətə görə sizin təsiriniz. Həftədə illik artımın 1/52-i */
  const popP = i => SC.pp[i] * twn(i) * (S.wp || 1) * (S.hp?.[i] || 1);
  const popOf = o => { let s = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) s += popP(i); return s; };
  const baseGrow = () => { const y = year(); return y < 1700 ? .003 : y < 1850 ? .005 : .009; }; // tarixi orta illik artım
  const myGrow = () => .013 * fdE('ins') - (myWars().length ? .002 : 0);
  function people() { S.wp = (S.wp || 1) * (1 + baseGrow() / 52); S.hp ??= {}; const g = 1 + myGrow() / 52; for (let i = 0; i < S.own.length; i++) if (S.own[i] === S.me) S.hp[i] = clamp((S.hp[i] || 1) * g, .5, 4); }
  /* sahələrə yatırım: S.m.fd = {sahə: fond}, S.m.iv = {sahə: həftəlik gəlirin faizi}. Fond həftədə 0,7% azalır */
  const FD = { ordu: 'Army', ins: 'People', teh: 'Education', iqt: 'Economy', yer: 'New lands' };
  const fdK = () => { const q = SC.pol[S.me]; return Math.max(1e-6, gdp() * clamp(q.val / Math.max(1e-9, q.gdp), .005, .2) * 12 / 52); };
  const fdE = k => { const x = S.m.fd?.[k]; return x > 0 ? 1 - Math.exp(-x / fdK()) : 0; };
  function gdpPut(p, c) { const L = p >= 0 ? [p] : provs(S.me), W = L.map(i => SC.pg[i]), s = W.reduce((a, b) => a + b, 0) || 1; S.gi ??= {}; L.forEach((i, n) => S.gi[i] = (S.gi[i] || 0) + c * W[n] / s); }
  const gdpTo = () => S.m.gp >= 0 && S.own[S.m.gp] === S.me ? S.m.gp : -1; // -1: bütün ölkə
  function gdpGain(p, c) { const o = S.gi, a = gdp(); S.gi = { ...o }; gdpPut(p, c); const g = gdp() - a; S.gi = o; return g; }
  function gdpInvest(p, c) { if (p >= 0 && S.own[p] !== S.me) return 'This province is not yours'; if (!(c > 0)) return 'The treasury is empty'; if (!pay(c)) return NO; gdpPut(p, c); return ''; }
  function invest(k, c) { if (!FD[k]) return 'No such field'; if (!(c > 0)) return 'The treasury is empty'; if (fdE(k) > .97) return 'This field is full: invest in another one'; if (!pay(c)) return NO; (S.m.fd ??= {})[k] = (S.m.fd[k] || 0) + c; return ''; }
  function investAuto(k, p) { const v = S.m.iv ??= {}; let o = 0; for (const j in v) if (j !== k) o += v[j]; v[k] = clamp(p, 0, 100 - o); return ''; }
  function funds(net) { const m = S.m; m.fd ??= {}; for (const k in m.fd) m.fd[k] *= .993; if (net > 0 && m.cash > 0) for (const k in m.iv) if (m.iv[k] > 0 && (k === 'udm' || FD[k] && fdE(k) < .97)) { const c = Math.min(m.cash, net * m.iv[k] / 100); m.cash -= c; if (k === 'udm') gdpPut(gdpTo(), c); else m.fd[k] = (m.fd[k] || 0) + c; } }
  const garrison = () => { let s = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === S.me && SC.own[i] !== S.me) s += SC.pp[i] * .003 * (1 - (S.integ[i] ?? .3)); s *= 1 - .4 * fdE('yer'); return Math.min(s, S.m.men * .5); };
  const quality = () => S.m.q * (.7 + .3 * S.m.ql) * (1 + .03 * S.m.bl.aka) * (1 + .005 * Math.min(30, citySum().kis + citySum().mek)) * (1 + .12 * fdE('ordu')) * (.7 + .35 * S.m.mor / 100);
  function power(o) { // 1000 əsgər ekvivalenti × keyfiyyət
    if (o === S.me) { let e = 0; for (const k in S.m.inv) { const t = TYPES[k]; if (t.cat !== 'sea') e += S.m.inv[k].n * t.price * 10 * age(k, year()) * (1 + .08 * S.m.mod[t.cat]); } return (Math.max(0, S.m.men - garrison()) * (1 + .08 * S.m.mod.inf) + e) * quality() / 1e3; }
    const t = T(o); return t.alive ? (t.men + t.val * 10 / (SC.ps * t.q * t.q)) * t.q * (.7 + .35 * t.mor / 100) / 1e3 : 0;
  }
  const scPower = (sc, i) => { const q = sc.pol[i]; return (q.mil + q.val * 10 / (sc.ps * q.q * q.q)) * q.q * .98 / 1e3; };
  // bir ölkənin bütün ordusu: öz ordunuz dəqiq, qalanları əsgər sayı və hərbi xərcdən hesablanır
  const seaK = y => types(y).filter(k => TYPES[k].cat === 'sea' && !TYPES[k].sp).pop();
  function fleet(o, sc, val, q, y) { const k = seaK(y); return k && sc.pol[o].pr.some(p => WD.prov[p][6]) ? { [k]: Math.max(1, Math.round(val * .06 / (TYPES[k].price * sc.ps * q * q))) } : {}; }
  function army(o, sc) {
    if (sc) { const q = sc.pol[o]; return { men: q.mil, eq: { ...arsenal(q.val, q.q, sc.y, sc.ps), ...fleet(o, sc, q.val, q.q, sc.y) }, y: sc.y }; }
    if (o === S.me) { const eq = {}; for (const k in S.m.inv) if (S.m.inv[k].n > 0) eq[k] = S.m.inv[k].n; return { men: S.m.men, eq, y: year(), q: quality(), mor: S.m.mor, gdp: gdp(), pop: popOf(o) }; }
    const t = T(o); let g = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) g += SC.pg[i];
    return { men: t.men, eq: { ...arsenal(t.val, t.q, year(), SC.ps), ...fleet(o, SC, t.val, t.q, year()) }, y: year(), q: t.q * (.7 + .35 * t.mor / 100), mor: t.mor, gdp: g, pop: popOf(o) };
  }
  // döyüşə qoşun göndərən müttəfiqlər: ən güclü üçü, hər biri sizin gücünüzün yarısına qədər
  const aides = foe => S.p.map((t, i) => i).filter(i => i !== S.me && i !== foe && T(i).alive && allied(i, S.me) && !allied(i, foe) && !warWith(i, S.me)).sort((a, b) => power(b) - power(a)).slice(0, 3).map(o => ({ o, on: 1, G: force(o, clamp(.5 * power(S.me) / Math.max(.01, power(o)), .01, .3), null) }));
  function join(m, L) { // müttəfiqlərin qüvvəsini birləşdir
    if (!L.length) return m; const r = { ...m, eq: { ...m.eq } }; let w = m.men + eqOf(m.eq), q = m.q * w; for (const g of L) { r.men += g.men; for (const k in g.eq) r.eq[k] = (r.eq[k] || 0) + g.eq[k]; const x = g.men + eqOf(g.eq); w += x; q += g.q * x; } r.q = +(q / Math.max(1, w)).toFixed(3); return r;
  }
  function hurt(o, l, rel) { const t = T(o); t.men = Math.max(50, t.men - l.men); let v = 0; for (const k in l.eq) v += l.eq[k] * TYPES[k].price * SC.ps * t.q * t.q; t.val = Math.max(t.val * .05, t.val - v); t.rel = clamp(t.rel - rel, -100, 100); }
  // düşmənlə sərhəddə olan ittifaqçılar onun qüvvəsinin bir hissəsini özünə çəkir
  const diverters = e => neighbors(e).filter(j => j !== S.me && T(j).alive && allied(j, S.me) && !allied(j, e));
  const price = k => TYPES[k].price * age(k, year()) * SC.ps * S.m.q * S.m.q;
  const warWith = (a, b) => S.wars.find(w => (w.a === a && w.d === b) || (w.a === b && w.d === a));
  const myWars = () => S.wars.filter(w => w.a === S.me || w.d === S.me);
  function rename(t) { // dövlətin öz adı; boş yazılsa, əvvəlki ad qayıdır
    t = String(t ?? '').replace(/[<>&"`\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); if (!t) { delete S.nm; return ''; } if (t.length < 2) return 'The name needs at least 2 letters'; const k = t.toLocaleLowerCase('az'); if (SC.pol.some((q, i) => i !== S.me && T(i).alive && q.name.toLocaleLowerCase('az') === k)) return 'A country with this name exists: use another name'; S.nm = t; return ''; }
  /* zəifləyəndə xəbər: son 8 həftənin ən yaxşı halı ilə müqayisə. Hər növ ən tez 16 həftədən bir */
  function weaken() {
    const m = S.m, p = power(S.me), H = S.hs = (S.hs || []).filter(x => S.week - x[0] <= 8 && S.week >= x[0]), W = S.wc ??= {}, can = k => !(W[k] > S.week), hit = (k, o) => { W[k] = S.week + 40; return { k, ...o }; }, b = H.reduce((a, x) => x[1] > (a?.[1] || 0) ? x : a, null), r0 = Math.max(0, ...H.map(x => x[2])), net = budget().net; H.push([S.week, p, m.mor, m.men]);
    if (b && p < b[1] * .8 && can('pw')) { S.hs = []; return hit('pw', { d: 1 - p / b[1], men: Math.max(0, b[3] - m.men), w: Math.max(1, S.week - b[0]) }); }
    if (m.cash <= 0 && can('cash')) return hit('cash', { w: 0, net }); if (net < 0 && m.cash < -net * 8 && can('cash')) return hit('cash', { w: Math.max(1, Math.floor(m.cash / -net)), net });
    if (m.mor < 45 && r0 > m.mor + 2 && can('mor')) return hit('mor', { v: m.mor }); return null;
  }
  function news(t, big) { S.news.unshift([S.week, t]); S.news.length = Math.min(S.news.length, 60); log(t, big); }

  /* ---- pul ---- */
  const B = { fab: ['Arms factory', 'faster production, price −3%'], kaz: ['Barracks', 'recruitment limit +12%'], aka: ['Military academy', 'army quality +3%'], hos: ['Hospital', 'more of the wounded return'], sen: ['Industrial zone', 'GDP +3%'], tur: ['Hotels and resorts', 'tourism income +35%'], qal: ['Fortress and defences', 'defence strength +5%'] };
  const buildCost = k => SC.pol[S.me].val * .05 * (S.m.bl[k] + 1) ** 1.4;
  const spendPer = () => Math.max(20, gdp() / popOf(S.me) * 1e6 * .12);
  function budget() {
    const m = S.m, G = gdp(), sanc = 1 - S.agg / 250, iq = 1 + .18 * fdE('iqt'), war = myWars().length, y = year();
    const tax = G * m.share / 100 / 52 * sanc * iq, tur = iq * G * (y >= 1950 ? .0035 : .002) * (1 + .35 * m.bl.tur) * (m.ad ? 1.7 : 1) * (1 + Math.min(.2, .005 * citySum().d) + .01 * citySum().abi) * (war ? .25 : 1) * sanc / 52;
    const trd = S.trade.reduce((s, o) => s + Math.min(G, SC.pol[o].gdp) * .0025 / 52, 0) * sanc;
    let up = 0; for (const k in m.inv) up += (m.inv[k].n + m.inv[k].d * .4) * price(k) * .38; const CS = citySum(); up = up * (1 - .02 * m.bl.fab) * (1 - Math.min(.3, .01 * CS.anb)) / 52;
    const wage = m.men * .28 * SC.pol[S.me].val / SC.pol[S.me].mil / 52, int = m.loan * .1 / 52;
    const site = (siteAll() + CS.inc) * sanc * iq, xr = S.vas.reduce((s, v) => s + vasPay(v), 0), lp = S.lord ? tax * S.lord.r : 0; return { G, tax, tur, trd, site, xr, lp, up, wage, int, tourists: tur * 1e6 / spendPer(), net: tax + tur + trd + xr + site - up - wage - int - lp, sanc };
  }
  /* ---- vilayətlərdəki tikililər: hər səviyyə həftəlik gəlir verir ---- */
  const SITE = { baz: ['Market', .022, 3], far: ['Farm', .018, 3], med: ['Mine', .026, 4], zav: ['Factory', .03, 5], lim: ['Port', .034, 5], seh: ['New city', .03, 8] };
  const siteName = k => k === 'zav' && year() < 1800 ? 'Workshop' : SITE[k][0], siteLv = (p, k) => S.site[p]?.[k] || 0;
  const sitesFor = p => Object.keys(SITE).filter(k => k === 'lim' ? P(p)[6] : k === 'med' ? biome(p) !== 'field' && biome(p) !== 'jungle' : 1);
  const siteBase = p => Math.max(SC.pg[p], SC.pol[S.me].gdp / SC.pol[S.me].pr.length * .4), hold = p => SC.own[p] === S.me ? 1 : S.integ[p] ?? .3;
  const siteInc = (p, k) => siteBase(p) * SITE[k][1] * hold(p) / 52; // bir səviyyənin həftəlik gəliri
  const siteCost = (p, k) => siteBase(p) * SITE[k][1] * (siteLv(p, k) + 1) * (k === 'seh' ? 2 : 1.3);
  function siteAll() { let s = 0; for (const p in S.site) if (S.own[p] === S.me) for (const k in S.site[p]) s += siteInc(+p, k) * S.site[p][k]; return s; }
  const siteOrd = (p, k) => S.m.ord.find(o => o.s && (p === undefined || (o.p === p && (!k || o.s === k)))), SITEQ = 10;
  function siteNo(p, k) { if (S.own[p] !== S.me) return 'This province is not yours'; if (!sitesFor(p).includes(k)) return 'You cannot build here'; if (siteLv(p, k) >= 3) return 'Already at the top level'; if (siteOrd(p, k)) return 'Already under construction'; if (S.m.ord.filter(o => o.s).length >= SITEQ) return `At most ${PL(SITEQ, 'sites')} can be built at once`; return ''; }
  function site(p, k, name) { const e = siteNo(p, k); if (e) return e; if (!pay(siteCost(p, k))) return NO; const w = SITE[k][2] + 2 * siteLv(p, k); S.m.ord.push({ s: k, p, w, t: w }); if (k === 'seh' && !S.sn[p]) S.sn[p] = String(name || '').trim().slice(0, 24) || 'New ' + P(p)[0]; return ''; }
  function siteBest(n) { const L = []; for (const p of provs(S.me)) for (const k of sitesFor(p)) if (k !== 'seh' && !siteNo(p, k)) L.push({ p, k, c: siteCost(p, k), i: siteInc(p, k) }); return L.sort((a, b) => Math.round(a.c / a.i) - Math.round(b.c / b.i) || b.i - a.i).slice(0, n); }
  function siteBulk() { let left = S.m.cash * .5, n = 0, c = 0; for (const x of siteBest(SITEQ * 6)) { if (x.c > left || siteNo(x.p, x.k)) continue; left -= x.c; c += x.c; n++; site(x.p, x.k); } return { n, c }; }
  /* paytaxtın içi: S.city[p] = {c: {xana: [bina, səviyyə]}, q: [{i: xana, w, t, c: qiymət}], d: {xana: bəzək}, st: üslub, rf: dam, gr: yer, nm: ad, em: gerb şəkli}. 9×9 xana, saray ortada (40).
     CB: [ad, köhnə ad, nə verir, qiymət payı, ən çox sayı, həftəlik gəlir payı] */
  const CB = { sar: ['Presidential palace', 'Palace', 'raises the level limit of other buildings', .03, 1, .004], ev: ['Apartment blocks', 'Houses', 'brings taxes', .008, 8, .008], baz: ['Shopping centre', 'Market', 'brings money', .014, 3, .014], kis: ['Military base', 'Barracks', 'army quality +0.5%', .016, 2, 0], anb: ['Military depot', 'Armoury', 'equipment upkeep −1%', .014, 2, 0], xes: ['Hospital', 'Infirmary', '1% more of the wounded return', .012, 1, 0], div: ['City defences', 'City wall', 'strengthens the capital\'s defence', .018, 1, 0], mek: ['University', 'Madrasa', 'brings money and trains the army', .014, 1, .005], mey: ['Park', 'Square', 'raises public morale every week', .01, 2, 0], abi: ['Symbol of the capital', 'Symbol of the capital', 'tourism +1%, raises public morale', .02, 1, .003] };
  const CD = { yol: 'Road', agac: 'Tree', gul: 'Rose garden', fev: 'Fountain', hey: 'Statue', fen: 'Lantern', bay: 'Flag', gol: 'Pond', ska: 'Bench', kos: 'Pavilion', saa: 'Clock tower', bos: 'Orchard', tag: 'Triumphal arch' }, CN = 9, CMAX = 10; let cv = 0, ck = '', cc = null;
  const ctName = k => CB[k][year() < 1850 ? 1 : 0], cityBase = () => SC.pol[S.me].val * .9 * clamp(gdp() / SC.pol[S.me].gdp, .5, 6), /* zəngin paytaxt oyunu pozmasın: baza ölkənin hərbi büdcəsidir */ cityLv = (p, k) => S.own[p] === S.me && S.city?.[p] ? Object.values(S.city[p].c).reduce((s, x) => s + (x[0] === k ? x[1] : 0), 0) : 0;
  function city(p) { if (!caps().includes(p) || S.own[p] !== S.me) return null; S.city ??= {}; if (!S.city[p]) { S.city[p] = { c: { 40: ['sar', 1], 30: ['ev', 1], 50: ['baz', 1] }, q: [], d: { 31: 'yol', 39: 'yol', 41: 'yol', 49: 'yol', 32: 'agac', 48: 'agac' }, st: 4, rf: 0, gr: 4, nm: '', em: '', ab: 0 }; cv++; }
    const C = S.city[p]; if (!C.ab) { C.ab = 1; if (!Object.values(C.c).some(x => x[0] === 'abi')) { const i = [22, 32, 48, 58, 20, 60, 21, 23, 57, 59].find(i => !C.c[i]); if (i !== undefined) { delete C.d[i]; C.c[i] = ['abi', 1]; } } if (C.gr === 0) C.gr = 4; if (C.st === (year() < 1850 ? 0 : 2)) C.st = 4; cv++; } return C; } // ab: köhnə yaddaşdakı şəhərə paytaxtın simvolu bir dəfə pulsuz verilir
  function citySum() { const key = S.me + '_' + S.y + '_' + S.week + '_' + cv; if (ck === key && cc?.S === S) return cc; const r = { S, inc: 0, d: 0 }; for (const k in CB) r[k] = 0; if (S.city) for (const p of caps()) { const C = S.city[p]; if (!C || S.own[p] !== S.me) continue; for (const i in C.c) { const [k, l] = C.c[i]; r[k] += l; r.inc += cityBase(p) * CB[k][5] * l / 52; } r.d += Object.values(C.d).filter(x => x !== 'yol').length; } ck = key; return cc = r; }
  const cityCost = (p, k, l) => cityBase(p) * CB[k][3] * (l + 1) * 1.3, cityW = (k, l) => 1 + Math.ceil(l / 2) + (k === 'sar' ? l : 0), cityQ = p => 2 + (S.city[p].c[40][1] >= 5 ? 1 : 0), decCost = p => cityBase(p) * .0004;
  function cityNo(p, i, k) { // k verilsə yeni bina, verilməsə yüksəltmə
    const C = city(p); if (!C) return 'This is not a capital'; const b = C.c[i], sl = C.c[40][1]; if (C.q.some(x => x.i === i)) return 'Work is already under way here'; if (C.q.length >= cityQ(p)) return `${cityQ(p)} builds are running at once: wait for one or speed it up`;
    if (k) { if (b) return 'This place is taken'; if (!CB[k] || k === 'sar' || !(i >= 0 && i < CN * CN)) return 'You cannot build here'; if (Object.values(C.c).filter(x => x[0] === k).length >= CB[k][4]) return `You can have at most ${CB[k][4]}`; return ''; }
    if (!b) return 'There is no building here'; if (b[1] >= CMAX) return 'Already at the top level'; if (b[0] !== 'sar' && b[1] >= sl) return `First raise the palace to level ${sl + 1}`; if (b[0] === 'sar') { const n = Object.entries(C.c).reduce((s, [j, x]) => s + (+j === 40 ? 0 : x[0] === 'abi' ? x[1] - 1 : x[1]), 0), need = 3 * sl; if (n < need) return `First the other buildings need a total level of ${need} (now ${n})`; } return '';
  }
  function cityUp(p, i, k) { const e = cityNo(p, i, k); if (e) return e; const C = S.city[p], b = C.c[i] || [k, 0], c = cityCost(p, b[0], b[1]); if (!pay(c)) return NO; delete C.d[i]; C.c[i] = b; const w = cityW(b[0], b[1]); C.q.push({ i, w, t: w, c }); cv++; return ''; }
  const cityFast = (p, i) => { const q = city(p)?.q.find(x => x.i === i); return q ? q.c * .8 * q.w / q.t : 0; };
  function cityDone(p, q) { const b = S.city[p].c[q.i]; if (b) { b[1]++; news(`${P(p)[0]}: ${ctName(b[0])} level ${b[1]} is ready`, 1); } S.city[p].q = S.city[p].q.filter(x => x !== q); cv++; }
  function cityRush(p, i) { const q = city(p)?.q.find(x => x.i === i); if (!q) return 'No work is under way here'; if (!pay(cityFast(p, i))) return NO; cityDone(p, q); return ''; }
  function cityMove(p, a, b) { const C = city(p); if (!C?.c[a] || a === 40) return 'This building cannot be moved'; if (C.c[b] || !(b >= 0 && b < CN * CN)) return 'This place is taken'; delete C.d[b]; C.c[b] = C.c[a]; delete C.c[a]; for (const q of C.q) if (q.i === a) q.i = b; cv++; return ''; }
  function cityDel(p, i) { const C = city(p); if (!C?.c[i] || i === 40) return 'This building cannot be demolished'; delete C.c[i]; C.q = C.q.filter(q => q.i !== i); cv++; return ''; }
  function cityDec(p, i, k) { const C = city(p); if (!C || !(i >= 0 && i < CN * CN)) return 'Not possible'; if (!k) { if (!C.d[i]) return 'There is no decoration here'; delete C.d[i]; cv++; return ''; } if (C.c[i]) return 'This place is taken'; if (!CD[k]) return 'Not possible'; if (C.d[i] === k) return ''; if (!pay(decCost(p))) return NO; C.d[i] = k; cv++; return ''; }
  function cityTick() { if (!S.city) return; for (const p of caps()) if (S.city[p]) for (const q of [...S.city[p].q]) if (--q.w <= 0) cityDone(p, q); const m = citySum().mey + .5 * citySum().abi; if (m && S.m.mor < 90) S.m.mor = Math.min(90, S.m.mor + .04 * m); }
  // fövqəladə vergi: 10 həftəlik büdcə dərhal, əvəzində xalqın ruhu düşür
  /* xəzinə sandığı: həftələr keçdikcə dolur, 6 həftədən sonra götürmək olur, 26 həftədə tam dolur */
  const box = () => { const w = Math.min(26, S.week - (S.m.bx ?? S.week)); return { ok: w >= 6, wait: Math.max(0, 6 - w), cash: budget().tax * .2 * w }; };
  function boxTake() { const x = box(); if (!x.ok) return `The chest will be ready in ${PL(x.wait, 'weeks')}`; S.m.cash += x.cash; S.m.bx = S.week; return ''; }
  const levyGain = () => budget().tax * 10, levyWait = () => Math.max(0, (S.m.lv ?? -99) + 20 - S.week);
  function levy() { if (levyWait()) return `Wait ${PL(levyWait(), 'weeks')} before collecting again`; if (S.m.mor < 35) return 'Public morale is too low'; S.m.cash += levyGain(); S.m.mor -= 12; S.m.lv = S.week; return ''; }
  const pay = c => { if (S.m.cash < c) return false; S.m.cash -= c; return true; };
  const NO = 'Not enough money';
  function build(k) { const m = S.m; if (m.bl[k] >= 10) return 'Already at the top level'; if (m.ord.some(o => o.b)) return 'Only one build at a time'; if (!pay(buildCost(k))) return NO; const w = 5 + 3 * m.bl[k]; m.ord.push({ b: k, w, t: w }); return ''; }
  function advert() { if (S.m.ad) return 'The campaign is already running'; if (!pay(adCost())) return NO; S.m.ad = 12; count('adv'); return ''; }
  const adCost = () => gdp() * .00012;
  function trade(o) { if (S.trade.includes(o)) { S.trade = S.trade.filter(x => x !== o); return ''; } if (S.trade.length >= 8) return 'You can have at most 8 trade deals'; if (T(o).rel < 10) return 'Relations must be at least 10: send aid first'; S.trade.push(o); news(`Trade deal signed with ${nm(o)}`, 1); return ''; }
  const loanMax = () => SC.pol[S.me].val * 1.2;
  function loan(x) { const m = S.m; if (x > 0) { x = Math.min(x, loanMax() - m.loan); if (x <= 0) return 'You have reached the loan limit'; m.loan += x; m.cash += x; } else { x = Math.min(-x, m.loan, Math.max(0, m.cash)); m.loan -= x; m.cash -= x; } return ''; }
  const devCost = p => Math.max(SC.pg[p] * .012, SC.pol[S.me].val * .002) * (1 + (S.dev[p] || 0));
  function develop(p) { if ((S.dev[p] || 0) >= 8) return 'The province is fully developed'; if (!pay(devCost(p))) return NO; S.dev[p] = (S.dev[p] || 0) + 1; return ''; }

  const fortCost = p => SC.pol[S.me].val * .008 * ((S.forts[p] || 0) + 1);
  function fortify(p) { if ((S.forts[p] || 0) >= 5) return 'The fortification is at full strength'; if (!pay(fortCost(p))) return NO; S.forts[p] = (S.forts[p] || 0) + 1; return ''; }
  // müharibədə düşmənlə, sülhdə ittifaqda olmadığınız ölkələrlə sərhəd vilayətləri
  function frontier() { const w = myWars().map(w => w.a === S.me ? w.d : w.a); return provs(S.me).filter(p => P(p)[8].some(j => S.own[j] !== S.me && (w.length ? w.includes(S.own[j]) : !allied(S.own[j], S.me)))); }

  /* ---- əsgər ---- */
  const AGE = a => a < 35 ? .0165 : .0145;
  const fit = a => 1.08 - ((a - 26) / (a < 26 ? 16 : 32)) ** 2 * .75;
  function recruitInfo(f) { // f: {a0,a1,reg,vol,wk}
    let sh = 0, q = 0; for (let a = f.a0; a <= f.a1; a++) { sh += AGE(a); q += AGE(a) * fit(a); }
    const L = f.reg >= 0 ? [f.reg] : provs(S.me), rate = (f.vol ? .05 : .16) * (1 + .12 * S.m.bl.kaz) * (1 + .3 * fdE('ins'));
    let pool = 0; for (const i of L) pool += Math.max(0, popP(i) * (1 + .15 * (S.site[i]?.seh || 0)) * sh * .5 * rate * (SC.own[i] === S.me ? 1 : (S.integ[i] ?? .3) * .6) - (S.drain[i] || 0));
    const ql = q / sh * (.62 + .55 * (1 - Math.exp(-f.wk / 9))) * (f.vol ? 1.1 : 1) * (1 + .06 * fdE('teh')), kit = .1 * SC.pol[S.me].val / SC.pol[S.me].mil;
    return { pool: Math.floor(pool), ql, cost: kit * (1 + f.wk * .06) * (f.vol ? 1.5 : 1), L };
  }
  function recruit(f, n) {
    const r = recruitInfo(f); n = Math.floor(Math.min(n, r.pool)); if (n < 1) return 'No suitable people left: widen the age range or the area'; if (!pay(n * r.cost)) return NO;
    for (const i of r.L) S.drain[i] = (S.drain[i] || 0) + n * popP(i) / r.L.reduce((s, j) => s + popP(j), 0);
    S.m.ord.push({ m: n, q: +r.ql.toFixed(3), w: f.wk, t: f.wk, a: [f.a0, f.a1], r: f.reg }); if (!f.vol) S.m.mor = Math.max(20, S.m.mor - Math.min(6, n / S.m.men * 8)); return '';
  }
  // muzdlu əsgər: hazır təlimlidir, 1 həftəyə gəlir, sayı məhduddur və tədricən yenilənir
  function mercInfo() { const q = SC.pol[S.me]; return { left: Math.max(0, Math.floor(Math.max(200, q.mil * .3, S.m.men * .15) - (S.m.mz || 0))), cost: .1 * q.val / q.mil * 3.5, ql: .95, wage: .28 * q.val / q.mil / 52 }; }
  function merc(n) { const r = mercInfo(); n = Math.floor(Math.min(n, r.left)); if (n < 1) return 'No mercenaries left, wait a few weeks'; if (!pay(n * r.cost)) return NO; S.m.mz = (S.m.mz || 0) + n; S.m.ord.push({ m: n, q: r.ql, w: 1, t: 1, a: [22, 45], r: -1, mz: 1 }); return ''; }
  const dismiss = n => { S.m.men -= Math.min(n, S.m.men - 100); };
  const addMen = (n, q) => { const m = S.m; m.ql = (m.ql * m.men + q * n) / (m.men + n || 1); m.men += n; };

  /* ---- texnika ---- */
  const slot = k => S.m.inv[k] ??= { n: 0, d: 0 };
  /* xaricdən alış: real satıcı ölkə, onun ehtiyatı, münasibətə görə qiymət, məsafəyə görə müddət */
  const EXP = { USA: 'arm art air aa uav sea rk', RUS: 'arm art air aa sea rk', CHN: 'arm art air aa uav sea rk', FRA: 'arm art air aa sea rk', DEU: 'arm art aa sea', ITA: 'arm art air aa sea', GBR: 'art air aa sea', KOR: 'arm art air aa sea rk', ISR: 'arm art aa uav rk', TUR: 'arm art uav sea rk', IRN: 'art aa uav rk', PRK: 'art rk', ESP: 'arm air sea', SWE: 'arm art air aa sea', UKR: 'arm art uav rk', POL: 'arm art aa', CZE: 'arm art', SRB: 'art arm', IND: 'art air aa rk', PAK: 'arm air', BRA: 'arm air art', NLD: 'sea', NOR: 'aa', ZAF: 'arm art uav' };
  const sells = (o, k) => { const t = TYPES[k], i = SC.pol[o].iso; return !SC.mod || (EXP[i].split(' ').includes(grpOf(k)) || !!t.by) && (!t.by || t.by.includes(i)); };
  const stockOf = (o, k) => { const t = T(o); if (TYPES[k].sp) return TYPES[k].cat === 'sea' && !SC.pol[o].pr.some(p => WD.prov[p][6]) ? 0 : Math.max(0, Math.max(1, Math.floor(t.val * .008 / (TYPES[k].price * SC.ps * t.q * t.q))) - (S.im[o + ' ' + k] || 0)); const a = TYPES[k].cat === 'sea' ? fleet(o, SC, t.val, t.q, year()) : arsenal(t.val, t.q, year(), SC.ps); return Math.max(0, Math.floor(Math.max(a[k] ? 1 : 0, (a[k] || 0) * .12) - (S.im[o + ' ' + k] || 0))); };
  const canSell = o => o !== S.me && T(o).alive && !SC.pol[o].tribe && !warWith(o, S.me) && T(o).rel >= -20;
  function offer(o, k) { const t = T(o); return { o, k, n: stockOf(o, k), c: price(k) * (clamp(1.4 - t.rel * .004, 1.1, 1.5) - (allied(o, S.me) ? .08 : 0) + S.agg * .002), w: clamp(Math.ceil(moveTime(capOf(o), -1).km / (year() < 1850 ? 400 : year() < 1945 ? 1200 : 2500)), 1, 8) }; }
  let mk = '', mc = null;
  function market() { // hər silah üçün satıcılar, ucuzdan bahaya
    const key = [S.me, S.y, S.week, S.wars.length, Math.round(S.agg), Object.values(S.im).join(), S.p.reduce((s, t) => s + Math.round(t.rel), 0), S.at].join('|'); if (key === mk) return mc; const r = {}, ks = types(year()); let L = SC.pol.map((q, i) => i).filter(canSell);
    if (SC.mod) L = L.filter(o => EXP[SC.pol[o].iso]); else L = L.sort((a, b) => T(b).val - T(a).val).slice(0, 25);
    for (const k of ks) r[k] = L.filter(o => sells(o, k)).map(o => offer(o, k)).filter(x => x.n > 0).sort((a, b) => a.c - b.c || a.w - b.w); mk = key; return mc = r;
  }
  const seller = (k, o) => { const L = market()[k] || []; return o >= 0 ? L.find(x => x.o === o) : L[0]; };
  function importEq(k, n, o) { keep(k);
    const x = seller(k, o); if (!x) return 'No country sells this equipment'; if (n > x.n) return `${nm(x.o)} can sell at most ${x.n} now`; const c = n * x.c; if (!pay(c)) return NO; const t = T(x.o), id = x.o + ' ' + k;
    S.im[id] = (S.im[id] || 0) + n; t.rel = clamp(t.rel + Math.min(5, 60 * c / SC.pol[x.o].val), -100, 100); S.m.ord.push({ k, n, w: x.w, t: x.w, o: x.o }); return '';
  }
  const cost = (k, how) => how === 'buy' ? seller(k)?.c ?? price(k) * 1.4 : price(k) * (1 - .03 * S.m.bl.fab);
  const known = y => Object.keys(TYPES).filter(k => TYPES[k].price && (TYPES[k].from ?? -9999) <= y); // zavod köhnə silahları da düzəldə bilir
  const makeW = k => Math.max(1, Math.round(TYPES[k].weeks / (1 + .15 * S.m.bl.fab)));
  // hərbi gəmilər sahildəki döyüşdə qoşunu gücləndirir (desant gəmisi yalnız daşıyır)
  const navy = () => { let v = 0; for (const k in S.m.inv) if (TYPES[k].cat === 'sea' && k !== 'lst') v += S.m.inv[k].n * TYPES[k].price * 10 * age(k, year()); return Math.min(.3, .5 * v / Math.max(1, S.m.men + eqOf(S.m.inv))); };
  const keep = k => { if (age(k, year()) < 1) (S.m.kp ??= {})[k] = 1; }; // özü seçib aldığı köhnə silah avtomatik dəyişdirilmir
  function order(k, n, how) { if (how === 'buy') return importEq(k, n); keep(k); if ((TYPES[k].from ?? -9999) > year()) return 'This weapon has not been invented yet'; if (!pay(n * cost(k, how))) return NO; const w = makeW(k); S.m.ord.push({ k, n, w, t: w }); return ''; }
  const repairCost = k => price(k) * .25;
  function repair(k) { const s = slot(k); let n = Math.min(s.d, Math.floor(S.m.cash / repairCost(k))); if (n < 1) return s.d ? NO : 'No damaged equipment'; pay(n * repairCost(k)); s.d -= n; S.m.ord.push({ k, n, w: 2, t: 2, fix: 1 }); return ''; }
  function sell(k, n) { const s = slot(k); n = Math.min(n, s.n); s.n -= n; S.m.cash += n * price(k) * .55; trim(); }
  const modCost = c => SC.pol[S.me].val * .08 * (S.m.mod[c] + 1) ** 1.3;
  function modern(c) { if (S.m.mod[c] >= 10) return 'Already at the top level'; if (!pay(modCost(c))) return NO; S.m.mod[c]++; return ''; }

  /* ---- qoşunun yerləşməsi: S.st[vilayət] = {men, eq}; qalanı ehtiyat ordudur (-1) ---- */
  const land1 = k => TYPES[k].cat !== 'sea', parts = () => [...Object.values(S.st), ...S.mv];
  function trim() { // itki və satışdan sonra bölgü ümumi saydan çox olmasın
    for (const p in S.st) { const u = S.st[p]; for (const k in u.eq) if (!(u.eq[k] >= 1)) delete u.eq[k]; if (S.own[p] !== S.me || (u.men < 1 && !Object.keys(u.eq).length)) delete S.st[p]; }
    const L = parts(), f = free(), s = L.reduce((a, u) => a + u.men, 0); if (s > f) for (const u of L) u.men = Math.floor(u.men * f / s);
    const K = new Set(L.flatMap(u => Object.keys(u.eq))); for (const k of K) { const n = S.m.inv[k]?.n || 0, t = L.reduce((a, u) => a + (u.eq[k] || 0), 0); if (t > n) for (const u of L) if (u.eq[k]) u.eq[k] = Math.floor(u.eq[k] * n / t); }
  }
  function pool(p) {
    if (p >= 0) return S.st[p] || { men: 0, eq: {} }; const L = parts(), eq = {}; for (const k in S.m.inv) if (land1(k)) { const n = Math.floor(S.m.inv[k].n - L.reduce((a, u) => a + (u.eq[k] || 0), 0)); if (n > 0) eq[k] = n; }
    return { men: Math.max(0, Math.floor(free() - L.reduce((a, u) => a + u.men, 0))), eq };
  }
  const add = (a, b, r = 1) => { const eq = { ...a.eq }; for (const k in b.eq) eq[k] = (eq[k] || 0) + Math.floor(b.eq[k] * r); return { men: a.men + Math.floor(b.men * r), eq }; };
  const joinP = () => Object.keys(S.st).map(Number).filter(j => S.own[j] === S.me); // döyüşə bütün rayonlardakı qoşun çağırıla bilər
  const attPool = p => joinP(p).reduce((a, j) => add(a, S.st[j]), pool(-1)); // ehtiyat + bütün rayonlardakı qoşun
  const defPool = attPool;
  function moveTime(f, t) { if ((f < 0) !== (t < 0) && S.caps?.length) { const L = caps(); if (L.length > 1) return L.map(c => moveTime(f < 0 ? c : f, t < 0 ? c : t)).sort((x, y) => x.km - y.km)[0]; } // ehtiyat ən yaxın paytaxtdan çıxır
    const a = P(f < 0 ? capOf(S.me) : f), b = P(t < 0 ? capOf(S.me) : t), r = Math.PI / 180, h = Math.sin((b[3] - a[3]) * r / 2) ** 2 + Math.cos(a[3] * r) * Math.cos(b[3] * r) * Math.sin((b[2] - a[2]) * r / 2) ** 2, km = 12742 * Math.asin(Math.sqrt(Math.min(1, h))), y = year(); return { km, w: clamp(Math.ceil(km / (y < 1850 ? 180 : y < 1945 ? 600 : 1500)), 1, 10) }; }
  function move(f, t, men, eq) {
    if (f === t) return 'Start and destination cannot be the same'; for (const p of [f, t]) if (p >= 0 && S.own[p] !== S.me) return 'This province is not yours'; const src = pool(f), e = {}; men = clamp(Math.floor(+men || 0), 0, src.men); let c = 0;
    for (const k in eq) { const n = clamp(Math.floor(+eq[k] || 0), 0, src.eq[k] || 0); if (n) { e[k] = n; c++; } } if (!men && !c) return 'Choose how many to send';
    if (f >= 0) { src.men -= men; for (const k in e) src.eq[k] -= e[k]; } const { w } = moveTime(f, t); S.mv.push({ f, t, men, eq: e, w, T: w }); trim(); return '';
  }
  function march() { for (const o of S.mv) if (--o.w <= 0 && o.t >= 0 && S.own[o.t] === S.me) { const u = S.st[o.t] ??= { men: 0, eq: {} }; S.st[o.t] = add(u, o); news(`Troops arrived in ${P(o.t)[0]}`, 1); } S.mv = S.mv.filter(o => o.w > 0); trim(); }

  /* ---- bir həftə ---- */
  const rnd = () => { S.seed = (S.seed * 1664525 + 1013904223) >>> 0; return S.seed / 4294967296; };
  /* illər keçdikcə texnika artır: dövlət zavodları hər rüb pulsuz texnika verir, köhnəlmiş silahlar yeni nəslə dəyişdirilir, icad olunan silahdan ilk dəstə gəlir */
  const std = y => types(y).filter(k => !TYPES[k].sp && TYPES[k].cat !== 'sea' && TYPES[k].price), heir = k => std(year()).filter(j => TYPES[j].cat === TYPES[k].cat && j !== k).sort((a, b) => (TYPES[b].from ?? -9999) - (TYPES[a].from ?? -9999))[0];
  const growRate = () => Math.min(.12, .05 + .01 * S.m.bl.fab); // ildə
  const growVal = () => { let v = 0; for (const k in S.m.inv) if (TYPES[k].cat !== 'sea') v += S.m.inv[k].n * price(k); return Math.max(v * growRate(), SC.pol[S.me].val * .03); };
  const nextType = () => Object.keys(TYPES).filter(k => TYPES[k].price && TYPES[k].from > year() && (!TYPES[k].by || TYPES[k].by.includes(SC.pol[S.me].iso))).sort((a, b) => TYPES[a].from - TYPES[b].from)[0];
  function supply() {
    const m = S.m, y = year(), c = m.yc ??= {}, got = m.yg ??= {}, put = (k, n) => { c[k] = (c[k] || 0) + n; const f = Math.floor(c[k]); if (f > 0) { c[k] -= f; slot(k).n += f; got[k] = (got[k] || 0) + f; } };
    if (S.week % 52 === 0) for (const k of types(y)) if (TYPES[k].from === y && (!TYPES[k].by || TYPES[k].by.includes(SC.pol[S.me].iso))) { const n = Math.max(1, Math.round(SC.pol[S.me].val * .01 / price(k))); if (TYPES[k].cat !== 'sea') { slot(k).n += n; got[k] = (got[k] || 0) + n; } news(`New weapon: ${TYPES[k].name}${TYPES[k].cat !== 'sea' ? `. The first ${n} were given to your army` : ' can now be built'}`, 1); }
    for (const k of Object.keys(m.inv)) if (TYPES[k].cat !== 'sea' && age(k, y) < 1 && m.inv[k].n > 0 && !m.kp?.[k]) { const j = heir(k); if (!j) continue; const n = Math.min(m.inv[k].n, Math.ceil(m.inv[k].n * .1)); m.inv[k].n -= n; put(j, n * TYPES[k].price / TYPES[j].price); }
    if (m.cash > 0 && budget().net > 0) { const v = growVal() / 4, L = std(y), w = L.map(k => (m.inv[k]?.n || 0) * price(k) + SC.pol[S.me].val * .02), s = w.reduce((a, b) => a + b, 0); L.forEach((k, i) => put(k, v * w[i] / s / price(k))); } else m.ys = 1;
    trim(); if (S.week % 52 === 0) { const L = Object.entries(got).sort((a, b) => b[1] * TYPES[b[0]].price - a[1] * TYPES[a[0]].price).slice(0, 3); if (L.length) news(`Year ${y < 0 ? 'BC ' + -y : y}: your army received ${L.map(([k, n]) => `${n} ${TYPES[k].name.toLocaleLowerCase('az')}`).join(', ')}`, 1); else if (m.ys) news('No new equipment this year: not enough money', 1); m.yg = {}; m.ys = 0; }
  }
  function economy() {
    if (S.week % 13 === 0) supply();
    const m = S.m, b = budget(), war = myWars().length; m.cash += b.net; funds(b.net); people(); if (S.caps?.some(p => S.own[p] !== S.me)) S.caps = S.caps.filter(p => S.own[p] === S.me); if (m.ad) m.ad--;
    m.g *= 1 + (2.5 - Math.max(0, m.share - 4) * .3 - (war ? 1 : 0) + 1.2 * fdE('teh')) / 5200;
    m.mor += (clamp(82 - Math.max(0, m.share - Math.max(8, SC.pol[S.me].val / SC.pol[S.me].gdp * 100)) * 2 + 6 * fdE('ordu'), 20, 95) - m.mor) * .025;
    if (m.cash < 0) { m.men *= .99; m.mor = Math.max(10, m.mor - .8); }
    delete m.auto.men; // sizdə əsgər özü artmır: yalnız çağırışla. Rəqiblər rise() ilə artır
    for (const k in m.auto) { const n = m.auto[k]; if (n && m.cash > n * cost(k)) order(k, n); }
    for (const o of m.ord) if (--o.w <= 0) { if (o.cp !== undefined) { if (S.own[o.cp] === S.me && o.add) { (S.caps ??= []).push(o.cp); news(`${P(o.cp)[0]} is now a capital too`, 1); } else if (S.own[o.cp] === S.me) { S.cap = o.cp; S.caps = (S.caps || []).filter(x => x !== o.cp); m.mor = Math.max(10, m.mor - 3); news(`The capital moved to ${P(o.cp)[0]}`, 1); } else news(o.add ? `${P(o.cp)[0]} was lost and could not become a capital` : 'The target province was lost, the capital stayed where it was', 1); } else if (o.b) { m.bl[o.b]++; news(`${B[o.b][0]}: level ${m.bl[o.b]} is ready`, 1); } else if (o.s) { if (S.own[o.p] === S.me) { const z = S.site[o.p] ??= {}; z[o.s] = (z[o.s] || 0) + 1; news(`${P(o.p)[0]}: ${o.s === 'seh' ? S.sn[o.p] + ' city' : siteName(o.s)} is ready${z[o.s] > 1 ? `, level ${z[o.s]}` : ''}`, 1); } } else if (o.m) { addMen(o.m, o.q); m.coh.unshift([S.week, Math.round(o.m), o.a, o.r, o.q]); m.coh.length = Math.min(m.coh.length, 8); } else slot(o.k).n += o.n; }
    m.ord = m.ord.filter(o => o.w > 0); if (m.ar !== 0) for (const k in m.inv) if (m.inv[k].d >= 1 && m.cash > 0) { const n = Math.min(Math.floor(m.inv[k].d), Math.floor(m.cash * .3 / repairCost(k))); if (n > 0) { m.cash -= n * repairCost(k); m.inv[k].d -= n; m.ord.push({ k, n, w: 2, t: 2, fix: 1 }); } }
    for (const w of m.wnd) if (--w[1] <= 0) addMen(w[0], m.ql); m.wnd = m.wnd.filter(w => w[1] > 0);
    for (const i in S.drain) if ((S.drain[i] *= .985) < 1) delete S.drain[i];
    for (const i in S.integ) S.integ[i] = Math.min(.95, S.integ[i] + .005 * (1 + 2 * fdE('yer')));
    envoys(); S.vas = S.vas.filter(v => T(v.o).alive); for (const v of S.vas) v.l = clamp(v.l + vasDrift(v), 0, 100); for (const o of S.trade) T(o).rel = Math.min(60, Math.max(T(o).rel, T(o).rel + .2)); { const F = foesOf(S.me); if (F.length) for (let i = 0; i < S.p.length; i++) if (i !== S.me && T(i).alive && T(i).rel < 40 && F.some(f => warWith(f, i))) T(i).rel += .4; }
    S.agg = Math.max(0, S.agg - .2); m.mz = (m.mz || 0) * .93; for (const i in S.im) if ((S.im[i] *= .93) < .5) delete S.im[i];
    if (S.tw && S.own[S.tw.p] === S.me) twnUp(S.tw.k + .006);
  }
  const border = (a, d) => { const o = []; for (let i = 0; i < S.own.length; i++) if (S.own[i] === d && P(i)[8].some(j => S.own[j] === a)) o.push(i); return o; };
  const neighbors = a => { const s = new Set(); for (let i = 0; i < S.own.length; i++) if (S.own[i] === a) for (const j of P(i)[8]) if (S.own[j] !== a) s.add(S.own[j]); return [...s]; };
  function helpers(d, foe) { let men = 0, val = 0, l = []; if (d !== S.me && (SC.mod || S.ap.some(x => x.includes(d)) || S.av[d] !== undefined)) SC.pol.forEach((q, i) => { if (i !== d && i !== foe && T(i).alive && i !== S.me && allied(i, d) && !allied(i, foe)) { men += T(i).men * .04 * T(i).q / T(d).q; val += T(i).val * .04 * T(d).q / T(i).q; l.push(i); } }); else if (d !== S.me) for (const i of S.pacts) if (i === d) l.push(i); return { men, val, l }; }
  /* ölkə içi üsyanlar. S.rb[p] = {n: silahlı üsyançı, w: həftə}; ilk 4 həftə etiraz (n = 0), sonra silahlı üsyan.
     Tutulmuş vilayət 14-cü həftədə qopur, öz vilayətiniz xəzinəni talayır. S.rc[p]: bu həftəyə qədər sakitdir */
  const RB1 = 4, RB2 = 14, rr = () => { S.rs = ((S.rs ?? S.seed) * 1664525 + 1013904223) >>> 0; return S.rs / 4294967296; };
  function risk(p) { // narazılıq 0–100 və səbəbləri
    const m = S.m, L = [], add = (t, v) => { v = Math.round(v); if (v) L.push([t, v]); }, n = S.st[p]?.men || 0;
    add('Conquered land', SC.own[p] === S.me ? 0 : 50 * (1 - (S.integ[p] ?? .3))); add('Public morale is low', Math.max(0, 70 - m.mor) * .9); add('Military tax is high', Math.max(0, m.share - 12) * 1.2); add('War weariness', Math.min(12, myWars().reduce((s, w) => s + w.w, 0) * .3)); add('The treasury is empty', m.cash < 0 ? 15 : 0);
    add('Troops are stationed here', -45 * Math.min(1, n / Math.max(1, rebN(p)))); add('Fortification', -3 * (S.forts[p] || 0)); add('Local investment', -20 * fdE('yer')); add('It is a capital', caps().includes(p) ? -20 : 0); add('Calmed down recently', (S.rc[p] || 0) > S.week ? -40 : 0); add('Has autonomy', S.au?.[p] ? -70 : 0); add('Has a tax cut', S.tx?.[p] > S.week ? -25 : 0);
    return { v: clamp(L.reduce((s, x) => s + x[1], 0), 0, 100), L };
  }
  const rebN = p => Math.round(clamp(popP(p) * .005, 100, Math.max(150, S.m.men * .3)));
  const rebs = () => Object.keys(S.rb).map(Number).filter(p => S.own[p] === S.me), rebSt = p => { const r = S.rb[p]; return r && { n: Math.round(r.n), w: r.w, arm: r.n > 0, left: Math.max(0, (r.n > 0 ? RB2 : RB1) - r.w), core: SC.own[p] === S.me }; };
  const rebCost = p => SC.pol[S.me].val * (.012 + .02 * clamp(SC.pp[p] / Math.max(1, SC.pol[S.me].pop), 0, 1)) * (S.rb[p]?.n ? 2 : 1);
  const calmP = (p, w) => { delete S.rb[p]; S.rc[p] = S.week + w; };
  const rebForce = p => { const q = SC.pol[S.me], n = S.rb[p].n, v = Math.min(.35 * n * q.val / Math.max(1, q.mil), S.m.men > 0 ? eqOf(S.m.inv) * SC.ps * S.m.q * S.m.q / 10 * .25 * n / Math.max(n, S.m.men) : 0); return { name: 'Rebels', men: Math.max(80, Math.round(n)), eq: arsenal(v, S.m.q, year(), SC.ps), q: +(quality() * .8).toFixed(3), y: year(), mod: {} }; };
  function rebPay(p) { if (!S.rb[p]) return 'There is no revolt here'; if (!pay(rebCost(p))) return NO; count('reb'); calmP(p, 40); S.m.mor = Math.min(100, S.m.mor + 1); news(`${P(p)[0]}: concessions made, people calmed down`, 1); return ''; }
  function rebPolice(p) { const r = S.rb[p]; if (!r) return 'There is no revolt here'; if (r.n) return 'It is already an armed revolt: you have to fight'; if (free() < rebN(p)) return `You need at least ${rebN(p)} free troops`; count('reb'); calmP(p, 16); S.m.mor = Math.max(10, S.m.mor - 3); news(`${P(p)[0]}: troops broke up the protest`, 1); return ''; }
  /* döyüşsüz yollar: hər birinin qiyməti və riski var. S.tx[p]: vergi güzəştinin son həftəsi, S.au[p]: muxtariyyət */
  const pct = x => Math.round(x * 100) + '%', rebAlly = () => S.p.map((_, i) => i).filter(j => j !== S.me && allied(j, S.me) && T(j).alive && T(j).rel >= 0 && !warWith(j, S.me) && T(j).men > 500).sort((a, b) => power(b) - power(a))[0];
  function rebWays(p) {
    const r = S.rb[p]; if (!r) return []; const a = r.n > 0, talk = clamp(.45 + (S.m.mor - 50) * .006 - risk(p).v * .003 - (a ? .15 : 0) + .2 * fdE('ins'), .1, .85), spy = a ? .5 : .65, sc = rebCost(p) * .35, j = rebAlly(), w = (r.tk || 0) - S.week;
    return [{ k: 'talk', t: `Talk to the leader: chance ${pct(talk)}`, d: a ? 'Free. If it fails, rebels grow by 15%' : 'Free. If it fails, an armed revolt comes closer', no: w > 0 ? `Again in ${PL(w, 'weeks')}` : '', ch: talk },
    { k: 'tax', t: 'Cut taxes', d: `This province gives half income for 26 weeks. ${a ? '40% of the rebels go home and you gain time' : 'The protest ends at once'}`, no: S.tx?.[p] > S.week ? 'Taxes are already cut' : '' },
    { k: 'auto', t: 'Grant autonomy', d: 'The revolt ends at once and hardly ever returns. Its income drops by 40% for good', no: caps().includes(p) || capOf(S.me) === p ? 'You cannot grant autonomy to a capital' : S.au?.[p] ? 'Has autonomy' : '' },
    { k: 'spy', t: `Arrest the leaders: chance ${pct(spy)}`, d: `${a ? 'If it works, half of the rebels scatter' : 'If it works, the protest ends'}. If it fails, public morale drops by 4%`, c: sc, no: r.sp ? 'You have already tried this in this revolt' : S.m.cash < sc ? 'Not enough money' : '', ch: spy },
    ...(a ? [{ k: 'ally', t: j === undefined ? 'Ask an ally for help' : `Ask for help: ${nm(j)}`, d: 'Scatters 60% of the rebels. Relations with the ally drop by 15', no: r.al ? 'The ally has already helped' : j === undefined ? 'You have no ally who can help' : '' }] : [])];
  }
  function rebWay(p, k) { // {no} və ya {ok: alındı, end: üsyan bitdi, m: mətn}
    const x = rebWays(p).find(x => x.k === k), r = S.rb[p]; if (!x) return { no: 'There is no revolt here' }; if (x.no) return { no: x.no }; if (x.c && !pay(x.c)) return { no: NO }; const a = r.n > 0, N = P(p)[0], mor = v => S.m.mor = clamp(S.m.mor + v, 10, 100);
    const end = (w, m) => { calmP(p, w); count('reb'); news(`${N}: ${m}`, 1); return { ok: 1, end: 1, m: `${N}: ${m}` }; }, cut = (f, m) => { r.n *= f; if (r.n < Math.max(60, rebN(p) * .25)) return end(20, `${m}, the revolt is over`); news(`${N}: ${m}`, 1); return { ok: 1, m: `${N}: ${m}. ${PL(Math.round(r.n), 'rebels')} left` }; }, fail = m => { news(`${N}: ${m}`, 1); return { ok: 0, m: `${N}: ${m}` }; };
    if (k === 'talk') { if (rr() < x.ch) return end(24, 'a deal was made with the rebel leader'); r.tk = S.week + 3; if (a) r.n *= 1.15; else r.w++; return fail(a ? 'the talks failed and the rebels grew' : 'the talks failed'); }
    if (k === 'tax') { (S.tx ??= {})[p] = S.week + 26; mor(1); if (!a) return end(26, 'taxes were cut, the protest is over'); r.w = Math.max(0, r.w - 4); return cut(.6, 'taxes were cut, some of the rebels went home'); }
    if (k === 'auto') { (S.au ??= {})[p] = 1; return end(30, 'autonomy was granted, the revolt is over'); }
    if (k === 'spy') { r.sp = 1; if (rr() < x.ch) return a ? cut(.5, 'the rebel leaders were arrested') : end(16, 'the protest leaders were arrested'); mor(-4); return fail('the leaders escaped and people got angry'); }
    const j = rebAlly(); r.al = 1; T(j).rel = Math.max(-100, T(j).rel - 15); T(j).men -= Math.min(T(j).men * .02, r.n * .1); return cut(.4, `${PL(nm(j), 'troops')} scattered the rebels`);
  }
  function auOff(p) { if (!S.au?.[p]) return 'It has no autonomy'; delete S.au[p]; S.m.mor = Math.max(10, S.m.mor - 3); if (!S.rb[p]) { delete S.rc[p]; if (rr() < .5) { S.rb[p] = { n: 0, w: 0 }; news(`${P(p)[0]}: autonomy was cancelled and people started to protest`, 1); return ''; } } news(`${P(p)[0]}: autonomy was cancelled`, 1); return ''; }
  function rebEnd(p, win, l, kill) { // üsyançılarla döyüşün nəticəsi
    if (win) count('reb');
    const m = S.m, back = Math.round(l.men * (.5 + .04 * m.bl.hos)), all = attPool(p); for (const j of joinP()) { const u = S.st[j]; u.men = Math.max(0, Math.floor(u.men - l.men * u.men / Math.max(1, all.men))); }
    m.men = Math.max(100, m.men - l.men); if (back) m.wnd.push([back, 6]); for (const k in l.eq) { const n = Math.min(slot(k).n, Math.round(l.eq[k])); slot(k).n -= n; slot(k).d += Math.round(n * .55); } trim();
    if (win) { calmP(p, 30); m.mor = clamp(m.mor + 2, 10, 100); news(`${P(p)[0]}: the revolt was put down`, 1); } else { S.rb[p].n = Math.max(80, S.rb[p].n - kill); m.mor = clamp(m.mor - 5, 10, 100); news(`${P(p)[0]}: the rebels beat off the attack`, 1); } return { back };
  }
  function revive(o, p, men) { const t = T(o), q = SC.pol[o]; if (!t.alive) { t.alive = 1; t.men = Math.max(200, men); t.val = q.val * .05; t.ai = .3; t.mor = 80; t.rel = 0; S.vas = S.vas.filter(v => v.o !== o); } else t.men += men * .5; }
  function unrest(calm, busy) {
    for (const p in S.rb) if (S.own[p] !== S.me) delete S.rb[p]; for (const p in S.rc) if (S.rc[p] <= S.week) delete S.rc[p]; const mine = provs(S.me);
    if (!calm && S.week > 14 && rebs().length < 4) {
      const L = mine.filter(p => !S.rb[p] && !((S.rc[p] || 0) > S.week)).map(p => [p, risk(p).v]), H = L.filter(x => x[1] > 35), avg = H.reduce((s, x) => s + x[1], 0) / (H.length || 1), hit = H.length ? rr() < Math.min(.12, .015 + .0006 * (avg - 35) * Math.sqrt(H.length)) : 0, C = hit ? H : S.week > 26 && L.length > 1 && rr() < .008 ? L : [];
      if (C.length) { let s = C.reduce((a, x) => a + x[1] + 3, 0) * rr(), i = 0; while (i < C.length - 1 && (s -= C[i][1] + 3) > 0) i++; S.rb[C[i][0]] = { n: 0, w: 0 }; news(`People are protesting in ${P(C[i][0])[0]}`, 1); }
    }
    for (const p of rebs()) {
      const r = S.rb[p]; r.w++; if (!r.n) { if (r.w >= RB1) { const v = risk(p).v; if (v < 25 && rr() < .6) { calmP(p, 20); news(`${P(p)[0]}: the protest died down by itself`, 1); } else { r.n = Math.round(rebN(p) * (.5 + v / 100)); news(`An armed revolt has started in ${P(p)[0]}!`, 1); } } continue; }
      S.m.mor = Math.max(10, S.m.mor - .3); r.n = Math.min(r.n * 1.05, Math.max(150, S.m.men * .5)); if (r.w < RB2) continue; const o = SC.own[p];
      if (o !== S.me && pcount(S.me) > 1) { const n = r.n; revive(o, p, n); delete S.rb[p]; capture(o, p); T(o).rel = Math.min(T(o).rel, -40); news(`${P(p)[0]} broke away from you after a revolt: ${nm(o)}`, 1); }
      else { const c = Math.max(0, S.m.cash) * .08; S.m.cash -= c; S.m.mor = Math.max(10, S.m.mor - 8); calmP(p, 20); news(`${P(p)[0]}: rebels looted 8% of the treasury and scattered`, 1); }
    }
    // rəqib ölkələrdə də üsyan olur
    if (S.week > 8 && rr() < .06) { const L = []; for (let i = 0; i < S.own.length; i++) { const a = S.own[i], b = SC.own[i]; if (a !== b && a !== S.me && b !== S.me && SC.pol[a].cap !== i && !allied(a, b) && pcount(a) > 1) L.push(i); } if (L.length) { const p = L[Math.floor(rr() * L.length)], a = S.own[p], b = SC.own[p]; revive(b, p, rebN(p)); capture(b, p); news(`${nm(a)}: ${P(p)[0]} revolted and broke away (${nm(b)})`, !!warWith(a, S.me)); } }
    if (S.week > 8 && rr() < .035) { const L = S.p.map((_, i) => i).filter(i => i !== S.me && T(i).alive && !SC.pol[i].tribe && pcount(i) > 2), E1 = L.filter(i => warWith(i, S.me) || T(i).mor < 50 || busy[i]), C = E1.length && rr() < .7 ? E1 : L; if (C.length) { const o = C[Math.floor(rr() * C.length)], t = T(o); t.men *= .94; t.val *= .95; t.mor = Math.max(10, t.mor - 6); news(`${nm(o)}: a revolt at home tied down part of the army`, !!warWith(o, S.me)); } }
  }
  /* düşmən də oyunçunun etdiklərini edir: xərac tələb edir, ittifaq bağlayır, zəifləri tabe edir, muzdlu alır */
  const dmPay = () => budget().tax * (S.dm ? S.dm.r : 0);
  function dmAsk(o) { const x = power(o) / Math.max(.01, power(S.me)); S.dm = { o, r: +clamp(.08 + .06 * (x - 1) + rnd() * .08, .1, .3).toFixed(2), t: S.week + 4 }; news(`${nm(o)} demands tribute from you`, 1); }
  function dmYes() { const d = S.dm; if (!d) return 'The demand is no longer there'; S.dm = null; stop(d.o); S.lord = { o: d.o, r: d.r, w: 0, miss: 0 }; S.env = Object.fromEntries(Object.entries(S.env).filter(([k]) => +k !== d.o)); T(d.o).rel = Math.max(T(d.o).rel, 0); news(`You started paying tribute to ${nm(d.o)}`, 1); return ''; }
  function conquer(o) { S.lord = null; S.dm = null; delete S.truce[o + '_' + S.me]; if (!warWith(o, S.me)) declare(o, S.me); const w = warWith(o, S.me); w.cq = 1; w.nx = w.w + 1; news(`${nm(o)} is attacking to conquer you`, 1); }
  function dmNo() { const d = S.dm; if (!d) return 'The demand is no longer there'; conquer(d.o); return ''; }
  const lordFree = () => !!S.lord && power(S.me) >= power(S.lord.o) * 1.1; // güclənmisinizsə, müharibəsiz qurtulursunuz
  const lordCost = () => S.lord ? budget().lp * 26 : 0; // yarım illik xəracla azadlığı satın almaq: müharibəsiz
  function lordBuy() { const l = S.lord; if (!l) return 'You pay tribute to nobody'; if (!pay(lordCost())) return NO; S.lord = null; if (S.dm?.o === l.o) S.dm = null; S.truce[l.o + '_' + S.me] = S.week + 40; news(`You made a deal with ${nm(l.o)}: a single payment ended the tribute`, 1); return ''; }
  function lordStop() { const l = S.lord; if (!l) return 'You pay tribute to nobody'; if (lordFree()) { S.lord = null; if (S.dm?.o === l.o) S.dm = null; S.truce[l.o + '_' + S.me] = S.week + 40; news(`You are independent: ${nm(l.o)} did not dare to fight you`, 1); } else conquer(l.o); return ''; }
  function ofYes() { const f = S.of; if (!f) return 'The offer is no longer there'; S.of = null; if (f.k === 'pact' && f.g > 0 && !pactInfo(f.o).no) S.m.cash += f.g; if (f.k === 'vas') { if (!warWith(f.o, S.me)) return 'The offer is no longer there'; bind(f.o, 50); return ''; } const x = pactInfo(f.o); if (x.no) return x.no; ally(f.o, x.need); return ''; }
  function ofNo() { const f = S.of; if (f?.k === 'pact') { (S.nof ??= {})[f.o] = S.week + 40; T(f.o).rel = Math.max(-100, T(f.o).rel - 6); } S.of = null; return ''; }
  // niyə ittifaq istəyir: ortaq düşmən, güclü qonşunun təhlükəsi, münasibət. Çətin vəziyyətdədirsə, üstəlik pul da verir
  function offerWhy(o) { const F = S.wars.filter(w => w.a === o || w.d === o).map(w => w.a === o ? w.d : w.a), M = foesOf(S.me), c = F.find(f => M.includes(f)); if (c !== undefined) return [4, `${nm(c)} is an enemy of you both`, .4]; if (F.length) return [3, `is at war with ${nm(F[0])} and looks for support`, 1]; const b = neighbors(o).find(j => j !== S.me && !allied(j, o) && power(j) > power(o) * 1.8); if (b !== undefined) return [2, `its strong neighbour ${nm(b)} scares it`, .6]; return T(o).rel > 5 ? [1.5, 'it has good relations with you', 0] : [power(S.me) > power(o) ? 1 : .4, 'it wants to rely on your strength', 0]; }
  /* rəqiblər öz aralarında: zəif qonşunu döyüşsüz xəraca bağlayır, müttəfiqlə birgə hücum edir, təhlükədə səfərbərlik elan edir */
  const vasOf = o => Object.keys(S.av).filter(v => S.av[v] === o).map(Number), alliesOf = o => { const L = new Set(); for (const [a, b] of S.ap) { if (a === o) L.add(b); if (b === o) L.add(a); } return [...L]; };
  function schemes(calm, busy) {
    const me = S.me, np = i => i !== me && T(i).alive && !SC.pol[i].tribe, all = S.p.map((_, i) => i).filter(np); if (all.length < 3) return; const any = L => L[Math.floor(rnd() * L.length)], tr = (a, b) => S.truce[a + '_' + b] > S.week;
    if (S.week > 10 && rnd() < .12) { // xərac tələbi
      const a = any(all), C = vasOf(a).length < 4 && S.av[a] === undefined ? neighbors(a).filter(j => np(j) && S.av[j] === undefined && !vasOf(j).length && !S.pacts.includes(j) && !vas(j) && !isLord(j) && !allied(a, j) && !warWith(a, j) && !busy[j] && power(a) > power(j) * 3) : [], j = C.length ? any(C) : -1;
      if (j >= 0) { if (rnd() < .7) { S.av[j] = a; news(`${nm(j)} got scared and started paying tribute to ${nm(a)}`); } else if (!S.calm && S.wars.length < 11 && !tr(a, j) && !busy[a]) { news(`${nm(j)} refused to pay tribute to ${nm(a)}`); declare(a, j); busy[a] = busy[j] = 1; } }
    }
    for (const v in S.av) { const a = S.av[v]; if (np(+v) && np(a) && power(a) < power(+v) * 1.5 && rnd() < .05) { delete S.av[v]; news(`${nm(+v)} stopped paying tribute to ${nm(a)}`); } }
    if (!S.calm && S.week > 8 && S.wars.length < 10 && S.ap.length && rnd() < .07) { // iki müttəfiq birlikdə bir ölkəyə girir
      const [a, b] = any(S.ap); if (np(a) && np(b) && !busy[a] && !busy[b]) { const nb = new Set(neighbors(b)), C = neighbors(a).filter(c => np(c) && nb.has(c) && !busy[c] && !allied(a, c) && !allied(b, c) && !S.pacts.includes(c) && !vas(c) && !tr(a, c) && !tr(b, c) && power(a) + power(b) > power(c) * 1.4);
        if (C.length) { const c = any(C); news(`${nm(a)} and ${nm(b)} attacked together: target ${nm(c)}`); declare(a, c); declare(b, c); const x = warWith(a, c), y = warWith(b, c); if (x) x.j = b; if (y) y.j = a; busy[a] = busy[b] = busy[c] = 1; } }
    }
    if (!calm && rnd() < .1) { // səfərbərlik: daha çox sizin düşmənləriniz və qonşularınız
      const F = foesOf(me).filter(np), N = neighbors(me).filter(j => np(j) && !allied(j, me)), i = F.length && rnd() < .5 ? any(F) : N.length && rnd() < .5 ? any(N) : any(all), q = SC.pol[i];
      if (!((S.mob ??= {})[i] > S.week) && !(power(i) > power(me) * ceil())) { const m0 = T(i).men, m1 = Math.min(m0 * 1.08, Math.max(m0, popOf(i) * .08)); if (m1 - m0 >= 100) { S.mob[i] = S.week + 26; T(i).men = m1; T(i).val *= 1.03; T(i).ai = Math.min(120, (T(i).ai || 1) * 1.03); news(`${nm(i)} declared mobilisation: +${PL(Math.round(m1 - m0).toLocaleString('en'), 'troops')}`, neighbors(me).includes(i)); } }
    }
  }
  function rivals(calm, busy) {
    const me = S.me, L = S.lord;
    if (L) { if (!T(L.o).alive) S.lord = null; else { L.w++; if (S.m.cash < 0) { L.miss++; if (L.miss >= 4) { news(`You could not pay the tribute`, 1); conquer(L.o); } else news(`Tribute is not paid: ${nm(L.o)} will attack in ${PL(4 - L.miss, 'weeks')}`, 1); } else L.miss = 0; if (S.lord && L.w % 52 === 0 && L.r < .35 && !lordFree()) { S.dm = { o: L.o, r: +Math.min(.35, L.r + .03).toFixed(2), t: S.week + 4, up: 1 }; news(`${nm(L.o)} wants to raise the tribute`, 1); } } }
    if (S.dm) { if (!T(S.dm.o).alive || allied(S.dm.o, me)) S.dm = null; else if (S.week > S.dm.t) dmNo(); }
    else if (!S.lord && !calm && S.week > 10 && !S.ev) {
      const w = myWars().find(w => { const e = w.a === me ? w.d : w.a; return w.w > 6 && !w.cq && power(e) > power(me) * 1.5; });
      if (w) { if (rnd() < .06) dmAsk(w.a === me ? w.d : w.a); }
      else if (!myWars().length && rnd() < .02) { const C = neighbors(me).filter(j => T(j).alive && !busy[j] && !SC.pol[j].tribe && !allied(j, me) && !S.trade.includes(j) && T(j).rel < 25 && !(S.truce[j + '_' + me] > S.week) && power(j) > power(me) * 1.25); if (C.length) dmAsk(C[Math.floor(rnd() * C.length)]); }
    }
    if (S.of) { if (S.week > S.of.t || !T(S.of.o).alive || (S.of.k === 'vas' ? !warWith(S.of.o, me) : warWith(S.of.o, me) || allied(S.of.o, me))) S.of = null; }
    else if (S.week > 5 && rnd() < .1) {
      const w = myWars().find(w => w.w > 16 && !vasInfo(w.a === me ? w.d : w.a).no && power(w.a === me ? w.d : w.a) < power(me) * .3);
      if (w) S.of = { k: 'vas', o: w.a === me ? w.d : w.a, t: S.week + 8 }; else { const N1 = neighbors(me), C = [...new Set([...N1, ...N1.flatMap(j => neighbors(j))])].filter(j => j !== me && T(j).alive && !SC.pol[j].tribe && !pactInfo(j).no && !allied(j, me) && !leftBy(j) && !((S.nof?.[j] || 0) > S.week) && T(j).rel > -30 && power(j) < power(me) * 4).map(j => [j, offerWhy(j)]); let z = rnd() * C.reduce((s, x) => s + x[1][0], 0); const c = C.find(x => (z -= x[1][0]) <= 0); if (c && S.pacts.length < 10) S.of = { k: 'pact', o: c[0], t: S.week + 8, y: c[1][1], g: Math.min(T(c[0]).val * .03, SC.pol[me].val * .06) * c[1][2] }; }
      if (S.of) news(S.of.k === 'vas' ? `${nm(S.of.o)} offers tribute for peace` : `${nm(S.of.o)} offers you an alliance: ${S.of.y}`, 1);
    }
    S.ap = S.ap.filter(([a, b]) => T(a).alive && T(b).alive && a !== me && b !== me && !warWith(a, b)); for (const v in S.av) if (!T(+v).alive || !T(S.av[v]).alive || +v === me || S.av[v] === me || vas(+v)) delete S.av[v];
    schemes(calm, busy); if (S.ap.length < 36 && rnd() < .18) { const W = S.wars.flatMap(w => [w.a, w.d]).filter(i => i !== me && !SC.pol[i].tribe), Z = W.length && rnd() < .6 ? W : SC.pol.map((q, i) => i).filter(i => i !== me && T(i).alive && !SC.pol[i].tribe), a = Z.length ? Z[Math.floor(rnd() * Z.length)] : me; // müharibədə olan daha çox müttəfiq axtarır
      if (a !== me && T(a).alive && !SC.pol[a].tribe) { const C = neighbors(a).filter(b => b !== me && T(b).alive && !SC.pol[b].tribe && !allied(a, b) && !warWith(a, b)); if (C.length) { const E2 = foesOf(a), b = C.find(j => E2.some(f => warWith(f, j))) ?? (rnd() < .4 ? C.find(j => alliesOf(a).some(k => allied(k, j))) : undefined) ?? C[Math.floor(rnd() * C.length)]; S.ap.push([a, b]); news(`${nm(a)} and ${nm(b)} formed an alliance`); } } } quits(calm || S.calm);
    for (const w of myWars()) { const e = w.a === me ? w.d : w.a; if (T(e).men < SC.pol[e].mil * .6 && rnd() < .05) { T(e).men += SC.pol[e].mil * .04; T(e).val *= .985; news(`${nm(e)} hired mercenaries`); } }
  }
  /* rəqiblərin inkişafı. S.gr: sizin həftəlik artımınızın (döyüşsüz) hamar ortası.
     Güclü rəqib (indi və ya başlanğıcda gücü sizinkinin yarısından çox) sizdən 2,2 dəfə sürətlə pul və əsgər yığır, zəif olan 0,8 dəfə.
     Sizdən ceil() dəfə (səviyyə ilə 1,8-dən 2,8-ə qədər) güclü olan yalnız əsas templə böyüyür. Əyalət nömrəsi artdıqca əsas temp də artır. */
  const EL = () => S.el || 1, baseUp = () => .002 + .0006 * Math.min(10, EL());
  function rise(busy) {
    const me = power(S.me), sc0 = scPower(SC, S.me), gr = Math.max(0, S.gr || 0), pw = S.p.map((_, i) => power(i)), top = Math.max(...pw.filter((_, i) => i !== S.me && T(i).alive)), chase = me > top * 1.2 ? .007 * Math.log(me / top) : 0, pc = S.p.map(() => 0), pp = S.p.map(() => 0); for (let i = 0; i < S.own.length; i++) { pc[S.own[i]]++; pp[S.own[i]] += popP(i); }
    const tribute = {}; for (const v in S.av) if (T(+v).alive) tribute[S.av[v]] = (tribute[S.av[v]] || 0) + SC.pol[v].val;
    S.p.forEach((t, i) => {
      if (!t.alive || i === S.me) return; const q = SC.pol[i], b = busy[i] ? 1.25 : 1, r = pw[i] / Math.max(.01, me), str = r > .5 || scPower(SC, i) > .5 * sc0, k = r > ceil() ? 0 : str ? 2.2 : .8, big = str || (pw[i] > top * .4 && !q.tribe);
      const g = clamp(Math.max(baseUp(), gr * k) + (big ? chase : 0), 0, .024) * (t.ht > S.week ? .3 : 1), men0 = t.men, val0 = t.val; t.ai = Math.min(120, (t.ai || 1) * Math.exp(g));
      const f = b * (1 - (vas(i)?.r || 0) * .3) * (S.av[i] !== undefined ? .92 : 1) * (1 + Math.min(.25, (tribute[i] || 0) / q.val * .15)) * (.35 + .65 * Math.min(1, pc[i] / Math.max(1, q.pr.length))), lim = Math.max(q.mil * f, pp[i] * .08), tm = Math.min(q.mil * t.ai * f, lim), tv = q.val * t.ai * f, s = (busy[i] ? .009 : .006) * (t.ht > S.week ? .3 : 1); if (t.tl) t.tl = t.tl < .01 ? 0 : t.tl * .99; // əsgər əhalinin 8%-ni keçmir
      if (t.men < tm) t.men = Math.min(tm, t.men * Math.exp(g)); if (t.val < tv) t.val = Math.min(tv, t.val * Math.exp(g)); t.men += (tm - t.men) * s; t.val += (tv - t.val) * s;
      t.up = [t.men - men0, t.val - val0]; t.mor += (80 - t.mor) * .02; const base = treaty(i, S.me) ? 70 : 0; if (t.rel < base && t.rel > -40) t.rel += .1;
    });
  }
  /* görevlər: eyni anda üç dənə. S.m.gv = {lv səviyyə, x bu səviyyədə bitən, L: [{k, a: başlanğıc, g: hədəf}], n: bitənlərin sayı, b: rəqiblərə verilən cəmi güc, w: dəyişmək üçün həftə}, S.m.ct: hadisə sayğacları */
  const sumV = o => Object.values(o || {}).reduce((a, b) => a + (+b || 0), 0), cnt = k => S.m.ct?.[k] || 0, count = k => { (S.m.ct ??= {})[k] = cnt(k) + 1; };
  const GV = { // v: indiki qiymət, g: hədəf (başlanğıcdan), ok: bu görev indi mümkündürmü, r: mükafat çəkisi
    win: { v: () => cnt('win'), g: (a, l) => a + 1 + Math.floor(Math.min(l, 9) / 3), r: 1.6 }, bmb: { v: () => cnt('bmb'), g: a => a + 2, ok: () => year() >= 1936 && Object.keys(BM).some(k => S.m.inv[k]?.n >= 1), r: 1.1 }, reb: { v: () => cnt('reb'), g: a => a + 1, ok: () => rebs().length > 0, r: 1 },
    men: { v: () => S.m.men, g: a => Math.ceil(a * 1.08), r: 1 }, eq: { v: () => eqOf(S.m.inv) / 10, g: a => Math.ceil(a * 1.1 + 20), r: 1.2 }, sit: { v: () => Object.values(S.site || {}).reduce((s, x) => s + sumV(x), 0), g: (a, l) => a + 2 + Math.min(3, Math.floor(l / 2)), r: 1 },
    dev: { v: () => sumV(S.dev), g: a => a + 2, ok: () => provs(S.me).some(p => (S.dev[p] || 0) < 7), r: .9 }, frt: { v: () => provs(S.me).reduce((s, p) => s + (S.forts[p] || 0), 0), g: a => a + 2, ok: () => provs(S.me).some(p => (S.forts[p] || 0) < 4), r: .8 },
    gdp: { v: () => gdp(), g: a => a * 1.02, r: 1 }, pct: { v: () => S.pacts.length, g: a => a + 1, ok: () => S.pacts.length < 5 && neighbors(S.me).some(j => !SC.pol[j].tribe && !pactInfo(j).no && !allied(j, S.me)), r: .9 }, mor: { v: () => S.m.mor, g: () => 85, ok: () => S.m.mor < 80, r: .7 },
    prv: { v: () => provs(S.me).length, g: (a, l) => a + 2 + Math.min(3, Math.floor(l / 3)), r: 1.5 }, vas: { v: () => S.vas.length, g: a => a + 1, ok: () => neighbors(S.me).some(j => !SC.pol[j].tribe && !vasInfo(j).no), r: 1.2 }, csh: { v: () => S.m.cash, g: a => Math.max(0, a) + SC.pol[S.me].val * .15, r: .8 },
    adv: { v: () => cnt('adv'), g: a => a + 1, ok: () => !S.m.ad, r: .7 }, cty: { v: () => caps().reduce((s, p) => s + Object.keys(CB).reduce((n, k) => n + cityLv(p, k), 0), 0), g: a => a + 2, r: 1 }, sts: { v: () => Object.keys(S.st).length, g: a => a + 1, ok: () => Object.keys(S.st).length < provs(S.me).length, r: .7 }, aut: { v: () => Object.values(S.m.auto).filter(x => x).length, g: a => a + 1, ok: () => Object.values(S.m.auto).filter(x => x).length < 4, r: .8 } };
  const lvl = () => S.m.gv?.lv || 1, lvNeed = l => Math.min(7, 2 + l), GMAX = .5; // rəqiblərə səviyyələrdən düşən əlavə güc 50%-i keçmir
  function gvNew(no) { const G = S.m.gv, C = Object.keys(GV).filter(k => k !== no && !G.L.some(x => x.k === k) && (!GV[k].ok || GV[k].ok())), k = C[Math.floor(Math.random() * C.length)] ?? 'men', a = GV[k].v(); return { k, a, g: GV[k].g(a, G.lv) }; }
  function gvs() { const G = S.m.gv ??= { lv: 1, x: 0, L: [], n: 0, b: 0, w: 0 }; while (G.L.length < 3) G.L.push(gvNew()); return G.L.map((x, i) => { const v = GV[x.k].v(), d = Math.max(1e-9, x.g - x.a); return { ...x, i, v, p: clamp((v - x.a) / d, 0, 1), done: v >= x.g, cash: gvCash(x.k) }; }); }
  const gvCash = k => SC.pol[S.me].val * .035 * GV[k].r * (1 + .08 * Math.min(10, lvl()));
  function gvTake(i) { // mükafat; səviyyə qalxanda rəqiblər də güclənir
    const x = gvs()[i], G = S.m.gv; if (!x?.done) return { no: 'The mission is not finished yet' }; S.m.cash += x.cash; G.n++; G.x++; G.L[i] = gvNew(x.k); const r = { cash: x.cash, up: 0 }; if (G.x < lvNeed(G.lv)) return r;
    G.x = 0; G.lv++; const c = SC.pol[S.me].val * .1; S.m.cash += c; S.m.mor = Math.min(100, S.m.mor + 5); r.up = G.lv; r.cash += c; const me = power(S.me), s = Math.min(.05, GMAX - G.b); r.b = Math.max(0, s); if (s > 0) { G.b += s; S.p.forEach((t, j) => { if (j === S.me || !t.alive || SC.pol[j].tribe || vas(j) || power(j) > me * ceil()) return; t.men *= 1 + s; t.val *= 1 + s; t.ai = Math.min(120, (t.ai || 1) * (1 + s)); }); }
    news(`Level ${G.lv}: rivals grew stronger too`, 1); return r;
  }
  function gvSwap(i) { const G = S.m.gv; if (S.week < G.w) return `You can change the mission in ${PL(G.w - S.week, 'weeks')}`; G.L[i] = gvNew(G.L[i].k); G.w = S.week + 4; return ''; }
  // rəqib sizin artımınıza uyğun böyüyərək sizdən ən çoxu bu qədər dəfə güclü ola bilər
  const ceil = () => Math.min(2.8, 1.6 + .1 * lvl() + .1 * EL());
  // əyaləti bitirmək: dünya gücünün və ya vilayətlərin yarısı
  const goal = () => Math.max(share(), pcount(S.me) / S.own.length);
  /* rəqibin qərarı: ümumi güc, əsgər sayı və texnika ayrıca müqayisə olunur, üstəlik düşmənin zəif anı (müharibə, üsyan, düşkün ruh) nəzərə alınır. 1 = bərabər */
  const milOf = o => { if (o === S.me) return { men: Math.max(1, S.m.men - garrison()), eq: eqOf(S.m.inv) * 10 }; const t = T(o); return { men: Math.max(1, t.men), eq: t.val * 10 / (SC.ps * t.q * t.q) }; };
  function odds(a, d) {
    const x = milOf(a), y = milOf(d), L = v => Math.log(clamp(v, .05, 20)); let s = .6 * L(power(a) / Math.max(.01, power(d) + (vas(d) ? power(S.me) * .7 : 0))) + .2 * L(x.men / y.men) + .2 * L((x.eq + 1) / (y.eq + 1));
    s += .12 * Math.min(3, S.wars.filter(w => w.a === d || w.d === d).length) - .25 * S.wars.filter(w => w.a === a || w.d === a).length; if (d === S.me) s += (S.m.mor < 45 ? .15 : 0) + .05 * Math.min(4, rebs().length) - .1 * Math.min(3, S.pacts.length); return Math.exp(s);
  }
  const whyA = e => { const x = milOf(e), y = milOf(S.me); return myWars().length ? 'it saw that you are fighting on another front' : rebs().length > 1 ? 'it saw the revolts in your country' : S.m.mor < 45 ? 'it saw that your army has lost heart' : x.eq > y.eq * 1.3 ? 'it reckoned it is stronger in equipment' : x.men > y.men * 1.3 ? 'it reckoned it has more troops' : 'it thinks you are weak'; };

  /* uzaqdan zərbə: qoşun göndərmədən raket, təyyarə və dronla vurmaq. km: mənzil, f: bir zərbədə silahın qiymətinə nisbətən dəyən ziyan, i: ələ keçmə payı.
     Raket və kamikadze dron işlənib bitir, təyyarə qayıdır (vurulanlar istisna). S.bm[p]: vilayətin müdafiəsi nə qədər zəifləyib, hər həftə bərpa olunur. */
  const BM = { krk: [150, 1.3, .1], bal: [y => y < 1960 ? 320 : y < 1980 ? 2500 : 6000, 1.6, .7], crm: [2500, 1.5, .9], hyp: [3000, 1.7, .25], mlr: [80, .1, .1], pl1: [250, .05, .6], pl2: [900, .05, .8], bom: [y => y < 1950 ? 2500 : 9000, .1, 1.1], jet: [1800, .06, .9], stl: [2400, .08, .25], hel: [350, .05, 1.2], uav: [1500, .12, 1], kam: [1500, 1.5, .8] };
  const one = k => TYPES[k].x === 'rk' || k === 'kam', bkm = k => typeof BM[k][0] === 'function' ? BM[k][0](year()) : BM[k][0];
  const kmPP = (a, b) => { const r = Math.PI / 180, A = P(a), C = P(b), h = Math.sin((C[3] - A[3]) * r / 2) ** 2 + Math.cos(A[3] * r) * Math.cos(C[3] * r) * Math.sin((C[2] - A[2]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  function bombFrom(p) { if (P(p)[8].some(j => S.own[j] === S.me)) return { p: P(p)[8].find(j => S.own[j] === S.me), km: 0 }; let b = null; for (const i of provs(S.me)) { const km = kmPP(i, p); if (!b || km < b.km) b = { p: i, km }; } return b; }
  function bombKit(p) { const f = bombFrom(p); return Object.keys(BM).map(k => ({ k, n: Math.floor(S.m.inv[k]?.n || 0), km: bkm(k), one: one(k) })).filter(x => x.n > 0).map(x => ({ ...x, ok: !!f && f.km <= x.km })); }
  function bombNo(p) {
    const o = S.own[p]; if (o === S.me) return 'This province is yours'; if (year() < 1805) return 'Long-range strikes are possible from 1805, with the first rockets'; if (!warWith(o, S.me)) return 'Declare war on this country first';
    if (S.sw === S.week) return 'You have already struck this week: run the time and strike again next week'; const K = bombKit(p); return !K.length ? 'You have no missiles, planes or drones: buy them in “Equipment”' : K.some(x => x.ok) ? '' : 'Your weapons do not reach this far'; }
  function bombPlan(p, eq) { // gözlənilən nəticə, təsadüfsüz
    const o = S.own[p], G = garrisonOf(p), y = year(), aa = Object.entries(G.eq).reduce((s, [k, n]) => s + (TYPES[k].cat === 'aa' ? n * TYPES[k].price : 0), 0); let v = 0; const h = {}; for (const k in eq) if (BM[k] && eq[k] > 0) v += h[k] = eq[k] * TYPES[k].price * BM[k][1] * age(k, y) * (1 + .08 * (S.m.mod[TYPES[k].cat] || 0));
    const a = .75 * aa / (aa + v * 1.5 + 1); let hit = 0; const lost = {}; for (const k in h) { const i = Math.min(.8, a * BM[k][2]); hit += h[k] * (1 - i); lost[k] = one(k) ? eq[k] : Math.min(eq[k], eq[k] * i * .2); }
    hit *= Math.sqrt(quality()); const t = T(o), all = t.val / (SC.ps * t.q * t.q); return { o, hit, stop: v ? 1 - hit / Math.sqrt(quality()) / v : 0, lost, men: Math.min(G.men * .3, hit * 11), val: Math.min(all * .1, hit * 1.1), ind: Math.min(.06, .5 * hit / Math.max(1, all)), soft: Math.min(.5, Math.max(.8 * hit * 10 / Math.max(1, G.men + eqOf(G.eq) * 10), .6 * Math.min(.3, hit * 11 / Math.max(1, G.men)))), all };
  }
  /* hər zərbədə rəqib əsgər, texnika, zavod gücü və xəzinə itirir: seçilən hədəf tam, qalanları qismən. t.tl: xəzinənin itən payı, t.ht: bu həftəyə qədər ordusunu çətin bərpa edir */
  const HT = { men: [1, .35, .2, .3], val: [.35, 1, .25, .4], ind: [.2, .3, 1, 1] };
  function bombHit(x, tg, u = 1) { const [a, b, c, d] = HT[tg] || HT.men; return { men: x.men * a * u, val: Math.min(.12, x.val / Math.max(1, x.all) * b * u), ind: x.ind * c * u, cash: treas(x.o) * Math.min(.1, x.ind * 1.4 * d * u) }; }
  /* zərbə izləri: S.hits[p] = {w son həftə, n zərbə sayı, me: 1 siz vurmusunuz | 0 sizi vurublar, o qarşı tərəf, men, eq, cash, ind, own: sizin sərf etdiyiniz silahlar}. 26 həftə saxlanır */
  const addEq = (a, b) => { for (const k in b) if (b[k] > 0) a[k] = (a[k] || 0) + b[k]; return a; };
  function mark(p, me, o, x) { const H = S.hits ??= {}; let h = H[p]; if (!h || h.me !== me || h.o !== o) h = H[p] = { n: 0, me, o, men: 0, eq: {}, cash: 0, ind: 0, own: {} }; h.w = S.week; h.n++; h.men += x.men || 0; h.cash += x.cash || 0; h.ind += x.ind || 0; addEq(h.eq, x.eq); addEq(h.own, x.own); }
  function bomb(p, eq0, tg) {
    const no = bombNo(p); if (no) return { no }; const eq = {}; for (const x of bombKit(p)) { const n = clamp(Math.floor(+eq0[x.k] || 0), 0, x.n); if (x.ok && n) eq[x.k] = n; } if (!Object.keys(eq).length) return { no: 'Choose at least one weapon' };
    const x = bombPlan(p, eq), t = T(x.o), u = .8 + rnd() * .4, eqs = () => arsenal(t.val, t.q, year(), SC.ps), e0 = eqs(), r = { p, tg, o: x.o, from: bombFrom(p).p, stop: x.stop, men: 0, val: 0, ind: 0, lost: {}, eq }; S.sw = S.week;
    for (const k in eq) { const n = one(k) ? eq[k] : Math.min(eq[k], Math.floor(x.lost[k] * u + rnd())); if (n) { S.m.inv[k].n -= n; r.lost[k] = n; } } trim();
    if (tg === 'ind') S.agg = clamp(S.agg + 2, 0, 100); const m0 = t.men, L = bombHit(x, tg, u); r.men = Math.min(Math.max(0, Math.floor(m0) - 50), Math.max(1, Math.round(L.men))); r.val = L.val; r.ind = L.ind; r.cash = L.cash; t.tl = Math.min(.9, (t.tl || 0) + L.cash / Math.max(1e-9, SC.pol[x.o].val * .5 + SC.pol[x.o].gdp * .008)); t.val *= 1 - r.val;
    t.ai = Math.max(.4, (t.ai || 1) * (1 - r.ind) * (1 - .5 * Math.min(.1, (r.men / Math.max(1, m0) + r.val) / 2))); t.ht = S.week + 4; // itkinin yarısı qalıcıdır, bərpa 4 həftə ləngiyir
    { const lost = () => { const e1 = eqs(); return Object.keys(e0).some(k => e0[k] > (e1[k] || 0)); }; for (let i = 0; i < 300 && !lost(); i++) t.val *= .9999; } // ən azı bir texnika
    t.men = Math.max(50, t.men - r.men); { const e1 = eqs(); r.eqL = {}; for (const k in e0) if (e0[k] > (e1[k] || 0)) r.eqL[k] = e0[k] - (e1[k] || 0); } mark(p, 1, x.o, { men: r.men, eq: r.eqL, ind: r.ind, cash: r.cash, own: r.lost });
    r.soft = x.soft * (tg === 'ind' ? .3 : 1) * u; (S.bm ??= {})[p] = Math.min(.6, (S.bm[p] || 0) + r.soft); r.bm = S.bm[p]; t.mor = clamp(t.mor - 1 - 6 * Math.min(1, r.soft * 2 + r.val * 5 + r.ind * 8), 10, 100); count('bmb'); const w = warWith(x.o, S.me); w[w.a === S.me ? 'ld' : 'la'] += r.men;
    if (!S.of && !vasInfo(x.o).no && (t.mor < 20 || power(x.o) < power(S.me) * .15) && rnd() < .35) { S.of = { k: 'vas', o: x.o, t: S.week + 8 }; r.of = 1; news(`${nm(x.o)} cannot stand the bombs: it offers tribute for peace`, 1); }
    news(`${P(p)[0]} was hit from afar${r.men ? `, enemy losses ${r.men}` : ''}`, 1); return r;
  }
  /* texnika bazası: rayonlara göndərilməyən bütün texnika bir vilayətdə saxlanır. S.dep: baza, S.dmv = {p, w}: köçürülür, S.bun[p]: sığınacaq səviyyəsi (0–5, hər biri zərbə itkisini 15% azaldır) */
  const depot = () => S.dep !== undefined && S.dep !== null && S.own[S.dep] === S.me ? S.dep : capOf(S.me), bunk = p => S.bun?.[p] || 0, bunkCost = p => SC.pol[S.me].val * .012 * (bunk(p) + 1);
  const eqAt = p => { const o = { ...(S.st[p]?.eq || {}) }; if (p === depot()) { const q = pool(-1).eq; for (const k in q) o[k] = (o[k] || 0) + q[k]; } return o; };
  let hopK = '', hopV = {}; function hops() { // hər vilayət düşmən ola biləcək sərhəddən neçə vilayət içəridədir
    const key = S.me + '_' + S.y + '_' + S.week + '_' + S.wars.length + '_' + S.pacts.length + '_' + pcount(S.me); if (hopK === key) return hopV; const L = provs(S.me), d = {}, q = []; for (const p of L) if (P(p)[8].some(j => S.own[j] !== S.me && !allied(S.own[j], S.me) && !vas(S.own[j]))) { d[p] = 0; q.push(p); }
    for (let i = 0; i < q.length; i++) for (const j of P(q[i])[8]) if (S.own[j] === S.me && d[j] === undefined) { d[j] = d[q[i]] + 1; q.push(j); } hopK = key; return hopV = d;
  }
  function safety(p) { // 0–100 və səbəbləri
    const L = [], add = (t, v) => { v = Math.round(v); if (v) L.push([t, v]); }, h = hops()[p], war = P(p)[8].some(j => S.own[j] !== S.me && warWith(S.own[j], S.me));
    add(war ? 'Borders an enemy' : h === 0 ? 'On the border with another country' : h === 1 ? 'Close to the border' : 'Far from the border', war ? -40 : h === 0 ? -25 : h === 1 ? -8 : Math.min(20, h === undefined ? 20 : 4 * h));
    if (year() >= 1915) { let km = 1e9; for (const w of myWars()) for (const b of provs(w.a === S.me ? w.d : w.a).slice(0, 40)) km = Math.min(km, kmPP(b, p)); if (km < 1e9) add('Distance to the enemy', km < 300 ? -15 : km < 1000 ? -8 : km > 4000 ? 15 : 0); }
    add('The capital is the enemy\'s main target', capOf(S.me) === p ? -15 : 0); add('Conquered land', SC.own[p] !== S.me ? -12 : 0); { const v = S.rb[p] ? 30 : risk(p).v > 35 ? 12 : 0; add(S.rb[p] ? 'There is a revolt here' : 'There is a risk of revolt', -v); } add('On the coast', P(p)[6] ? -8 : 0);
    add('Mountainous', biome(p) === 'mount' ? 8 : 0); add('Fortification', 3 * (S.forts[p] || 0)); add('Shelter', 6 * bunk(p)); add('Troops are stationed here', Math.min(10, 40 * (S.st[p]?.men || 0) / Math.max(1, S.m.men))); return { v: clamp(60 + L.reduce((s, x) => s + x[1], 0), 3, 98), L, h };
  }
  const safest = n => provs(S.me).map(p => [p, safety(p).v]).sort((a, b) => b[1] - a[1] || SC.pp[b[0]] - SC.pp[a[0]]).slice(0, n);
  function depMove(p) { if (S.own[p] !== S.me) return 'This province is not yours'; if (p === depot() && !S.dmv) return 'The equipment is already here'; if (S.dmv?.p === p) return 'The equipment is already on its way here'; if (p === depot()) { S.dmv = null; return ''; } S.dmv = { p, w: moveTime(depot(), p).w || 1 }; return ''; }
  function shelter(p) { if (S.own[p] !== S.me) return 'This province is not yours'; if (bunk(p) >= 5) return 'The shelter is at its top level'; if (!pay(bunkCost(p))) return NO; (S.bun ??= {})[p] = bunk(p) + 1; return ''; }
  function depTick() { if (S.dep !== undefined && S.dep !== null && S.own[S.dep] !== S.me) S.dep = null; const d = S.dmv; if (!d) return; if (S.own[d.p] !== S.me) { S.dmv = null; news('The province the equipment was moving to was lost', 1); return; } if (--d.w <= 0) { S.dep = d.p; S.dmv = null; news(`The equipment base moved to ${P(d.p)[0]}`, 1); } }
  function depLost(p) { const q = pool(-1).eq, l = {}; for (const k in q) { const n = Math.floor(q[k] * .1); if (n) { S.m.inv[k].n -= n; l[k] = n; } } S.dep = null; trim(); const n = Object.values(l).reduce((a, b) => a + b, 0); if (n) news(`The equipment base in ${P(p)[0]} was lost: ${n} pieces fell to the enemy`, 1); }
  function bombed(e, w) { // düşmənin uzaqdan zərbəsi
    if (year() < 1936 || w.w < 3 || SC.pol[e].tribe || rnd() > .09 || power(e) < power(S.me) * .2) return; const t = T(e), B = provs(e), L = provs(S.me).map(p => [p, Math.min(...B.slice(0, 40).map(b => kmPP(b, p)))]).filter(x => x[1] < (year() < 1960 ? 1200 : 4000)); if (!L.length) return;
    const dp = depot(), p = L.some(x => x[0] === dp) && rnd() < .12 + .4 * (1 - safety(dp).v / 100) ? dp : rnd() < .2 && L.some(x => x[0] === capOf(S.me)) ? capOf(S.me) : L[Math.floor(rnd() * L.length)][0], v = .006 * t.val / (SC.ps * t.q * t.q) * (.6 + rnd() * .8); t.val *= .996; let aa = 0; for (const k in S.m.inv) if (TYPES[k].cat === 'aa') aa += S.m.inv[k].n * TYPES[k].price * age(k, year());
    const i = .85 * aa / (aa + v * 4 + 1), hit = v * (1 - i) * Math.sqrt(t.q), men = Math.round(Math.min(S.m.men * .01, hit * 8)), cash = Math.min(Math.max(0, S.m.cash) * .02, SC.pol[S.me].val * .004); S.m.men = Math.max(100, S.m.men - men); S.m.cash -= cash * (1 - i); S.m.mor = Math.max(10, S.m.mor - 1.5 * (1 - i));
    const lost = {}, here = eqAt(p), sh = 1 - .15 * bunk(p), K = Object.keys(here).filter(k => TYPES[k].cat !== 'sea' && here[k] >= 1), K3 = K.sort((a, b) => here[b] * TYPES[b].price - here[a] * TYPES[a].price).slice(0, 4); for (const k of K3) { const n = Math.min(Math.ceil(here[k] * .03), S.m.inv[k].n, Math.floor(hit * 1.2 * sh / K3.length / TYPES[k].price + rnd())); if (n > 0) { S.m.inv[k].n -= n; S.m.inv[k].d += Math.round(n * .4); lost[k] = n; } } trim(); mark(p, 0, e, { men, eq: lost, cash: cash * (1 - i) });
    S.sh = { p, dep: p === dp ? 1 : 0, from: B[0], w: S.week, men, eq: lost, cash: cash * (1 - i), stop: i, o: e }; news(`${nm(e)} struck ${P(p)[0]} from afar: ${PL(men, 'troops')} lost, your defence stopped ${Math.round(i * 100)}%`, 1);
  }
  /* gücü çatmayan düşmən tək hücum etmir: 3 həftə qüvvə yığır, müttəfiqlərini və başqa düşmənlərinizi çağırır */
  function gather(e, w) {
    if (S.week < (w.gt || 0) || SC.pol[e].tribe && S.reg || rnd() > .8) return false; const N = [...new Set([...neighbors(e), ...neighbors(S.me)])].filter(j => j !== S.me && j !== e && T(j).alive && power(j) > power(S.me) * .02), at = N.filter(j => warWith(j, S.me) && !warWith(j, e) && !warWith(j, S.me).ga);
    const fr = N.filter(j => !warWith(j, S.me) && !warWith(j, e) && !allied(j, S.me) && !vas(j) && !isLord(j) && !S.trade.includes(j) && !SC.pol[j].tribe && !(S.truce[j + '_' + S.me] > S.week) && (allied(j, e) || T(j).rel < -25)).sort((a, b) => power(b) - power(a)).slice(0, myWars().length > 2 ? 0 : 2), H = [...at.sort((a, b) => power(b) - power(a)), ...fr].slice(0, 4);
    if (power(e) + H.reduce((s, j) => s + power(j), 0) < power(S.me) * .12) return false; w.gt = S.week + 16; w.ga = { h: H }; w.nx = w.w + 3; for (const j of H) if (!warWith(j, S.me)) { declare(j, S.me); warWith(j, S.me).nx = 5; }
    S.gn = { e, h: H, w: S.week }; news(H.length ? `Enemies unite: ${[e, ...H].map(nm).join(', ')} will attack together in 3 weeks` : `${nm(e)} is gathering all its forces: it will attack in 3 weeks`, 1); return true;
  }
  function evForce(v) { // hücum edən ordu, qoşulanlarla birgə
    const H = (v.h || []).filter(j => T(j).alive), t = T(v.e), h = { men: 0, val: 0, l: H }; for (const j of H) { h.men += T(j).men * T(j).q / t.q; h.val += T(j).val * t.q / T(j).q; } const g = force(v.e, v.f, H.length ? h : undefined); if (H.length) g.name += ' and allies'; return g;
  }
  /* hər ölkə ona hücum edənə cavab verir: S.gd = {itirən_alan: həftə}, w.rv = müharibədə gözləyən cavab hücumu */
  const grudge = (a, b) => { (S.gd ??= {})[a + '_' + b] = S.week + 90; }, warsOf = i => S.wars.filter(w => w.a === i || w.d === i).length;
  function revenge(w) {
    const { o, p, t } = w.rv, e = w.a === o ? w.d : w.a; delete w.rv; if (!T(o).alive || !T(e).alive) return; const back = S.own[p] === e, b = border(o, e), q = back ? p : b[Math.floor(rnd() * b.length)]; if (q === undefined) return;
    const k = clamp(.15 + .4 * power(o) / Math.max(.01, power(e)) * (warsOf(e) > 1 ? 1.5 : 1), .1, .85), win = rnd() < k; T(o).men *= win ? .985 : .97; T(e).men *= win ? .97 : .985; // rəqib başqa cəbhədə də vuruşursa, cavab daha tez alınır
    if (win) { capture(o, q); news(`${nm(o)} struck back: ${back ? 'geri ' : ''}took ${P(q)[0]} from ${nm(e)}`); w.pr = 0; w.w = Math.min(w.w, 40); grudge(e, o); if (T(e).alive && S.wars.includes(w) && rnd() < .5) w.rv = { o: e, p: q, t: S.week + 3 + Math.floor(rnd() * 3) }; }
    else news(`${nm(o)} struck back at ${nm(e)} but was beaten off`);
  }
  function avenge(busy) { // torpağını itirən ölkə, düşməni başqası ilə vuruşanda qisas alır
    for (const k in S.gd) { if (S.gd[k] <= S.week) { delete S.gd[k]; continue; } const [a, b] = k.split('_').map(Number); if (!T(a)?.alive || !T(b)?.alive || a === S.me || b === S.me) { delete S.gd[k]; continue; }
      if (S.calm || S.wars.length >= 12 || busy[a] || warWith(a, b) || allied(a, b) || !warsOf(b) || rnd() > .06 || !border(a, b).length || odds(a, b) < .7) continue; delete S.gd[k]; delete S.truce[a + '_' + b]; delete S.truce[b + '_' + a]; news(`${nm(a)} takes revenge: it attacked ${nm(b)} while it was fighting on another front`); declare(a, b); busy[a] = busy[b] = 1; }
  }
  function world() {
    depTick(); for (const p in S.hits) if (S.week - S.hits[p].w > 26) delete S.hits[p];
    for (const p in S.bm) { S.bm[p] *= .9; if (S.bm[p] < .03 || S.own[p] === S.me) delete S.bm[p]; }
    for (const v of [...S.vas]) if (v.l < 15 && rnd() < .06) { S.vas = S.vas.filter(x => x !== v); delete S.truce[v.o + '_' + S.me]; news(`${nm(v.o)} revolted and refused to pay tribute`, 1); if (!warWith(v.o, S.me)) { declare(v.o, S.me); warWith(v.o, S.me).nx = 3; } }
    const busy = {}; for (const w of S.wars) busy[w.a] = busy[w.d] = 1;
    rise(busy);
    for (const w of [...S.wars]) {
      w.w++; const mine = w.a === S.me || w.d === S.me;
      if (mine) { // düşmən əks-hücumu
        const e = w.a === S.me ? w.d : w.a; 
        const al = diverters(e); if (al.length && rnd() < .07) { const j = al[Math.floor(rnd() * al.length)], L = border(j, e).filter(p => p !== capOf(e)); if (L.length && pcount(e) > SC.pol[e].pr.length * .6) { const p = L[Math.floor(rnd() * L.length)]; capture(j, p); news(`Your ally ${nm(j)} attacked with you and took ${P(p)[0]}`, 1); } }
        bombed(e, w); if (S.ev || w.w < w.nx) continue;
        if (w.ga) { // yığılıb birləşdilər: birgə hücum
          const H = w.ga.h.filter(j => T(j).alive && warWith(j, S.me)), b = border(e, S.me), U = power(e) + H.reduce((s, j) => s + power(j), 0); delete w.ga; w.nx = w.w + 5; if (!b.length || U < power(S.me) * .08) continue;
          const f = clamp(Math.min(1.35, 1 + .04 * EL() + .01 * lvl()) * power(S.me) * (.9 + rnd() * .25) / U, S.reg ? .001 : .1, .9), g = x => (S.forts[x] || 0) + 4 * (S.st[x]?.men || 0) / Math.max(1, free()); b.sort((x, y) => g(x) - g(y)); for (const j of H) { const u = warWith(j, S.me); u.nx = Math.max(u.nx, u.w + 4); }
          S.ev = { p: b[Math.floor(rnd() * rnd() * b.length)], e, f, h: H }; news(`${nm(e)}${H.length ? ` and allies (${H.map(nm).join(', ')})` : ' with all its forces'} is attacking ${P(S.ev.p)[0]}`, 1); continue;
        }
        const od = odds(e, S.me); if (od < 1 && gather(e, w)) continue; w.nx = w.w + 2 + Math.floor(rnd() * (w.cq || od > 1 ? 2 : 4));
        const b = border(e, S.me); if (!b.length) continue; if (power(e) < power(S.me) * .2 || (od < .45 && rnd() < .5)) continue; // zəif olanda qüvvə toplayır, güclü olanda tələsir
        const f = clamp(Math.min(1.2, .93 + .04 * EL() + .01 * lvl()) * power(S.me) * (.7 + rnd() * .45) / power(e), S.reg ? .001 : .1, .7) * Math.max(.6, 1 - .12 * diverters(e).length); { const g = x => (S.forts[x] || 0) + 4 * (S.st[x]?.men || 0) / Math.max(1, free()); b.sort((x, y) => g(x) - g(y)); } S.ev = { p: b[Math.floor(rnd() * rnd() * b.length)], e, f }; news(`${nm(e)} is attacking ${P(S.ev.p)[0]}`, 1); continue;
      }
      const mate = w.j !== undefined && T(w.j).alive && warWith(w.j, w.d) ? power(w.j) * .6 : 0, r = (power(w.a) + mate) / Math.max(.01, power(w.d) * 1.15); w.pr += clamp(9 * Math.log(r), -12, 12);
      for (const x of [w.a, w.d]) { T(x).men *= .994; T(x).val *= .995; }
      if (Math.abs(w.pr) > 26) { const [win, los] = w.pr > 0 ? [w.a, w.d] : [w.d, w.a], b = border(win, los); w.pr = 0; if (S.av[los] === undefined && power(win) > power(los) * 3 && rnd() < .2) { S.av[los] = win; S.wars = S.wars.filter(x => x !== w); news(`${nm(los)} started paying tribute to ${nm(win)}`); } else if (b.length) { const p = b[Math.floor(rnd() * b.length)]; capture(win, p); grudge(los, win); if (T(los).alive) w.rv = { o: los, p, t: S.week + 2 + Math.floor(rnd() * 3) }; } else S.wars = S.wars.filter(x => x !== w); }
      if (w.rv && S.week >= w.rv.t && S.wars.includes(w)) revenge(w);
      if (S.wars.includes(w) && S.wars.length < 12 && !S.calm && w.w > 2 && rnd() < .09) { // müttəfiqi müharibəyə qoşulur
        const [me1, foe] = rnd() < .65 ? [w.d, w.a] : [w.a, w.d], j = [...new Set([...neighbors(foe), ...neighbors(me1)])].find(i => i !== S.me && i !== me1 && i !== foe && T(i).alive && !busy[i] && !SC.pol[i].tribe && allied(i, me1) && !allied(i, foe) && !warWith(i, foe) && !(S.truce[i + '_' + foe] > S.week) && power(i) > power(foe) * .15); if (j !== undefined && foe !== S.me) { news(`${nm(j)} joined the war for its ally ${nm(me1)}`); declare(j, foe); busy[j] = 1; }
      }
      if (w.w > 60) S.wars = S.wars.filter(x => x !== w);
      if (!S.wars.includes(w) && T(w.a).alive && T(w.d).alive) { S.truce[w.a + '_' + w.d] = S.truce[w.d + '_' + w.a] = S.week + 30; if (S.av[w.a] !== w.d && S.av[w.d] !== w.a) news(`${nm(w.a)} and ${nm(w.d)} made peace`); }
    }
    const calm = S.reg && S.week < (S.w0 || 0) + 20; // yeni rayona ilk 20 həftə toxunmurlar
    avenge(busy); foresight(calm); unrest(calm, busy); rivals(calm, busy); const safe = j => allied(j, S.me) || isLord(j) || S.dm?.o === j, guard = S.lord && rnd() < .5; // xərac alan sizə toxunmur, başqalarını da çəkindirir
    for (let z = 0; z < 5 && S.week > 10; z++) { // hər həftə 5 ölkə vəziyyəti hesablayır
      const i = Math.floor(rnd() * S.p.length); if (rnd() > .11) continue;
      if (T(i).alive && i !== S.me && !busy[i] && !SC.pol[i].tribe) { const c = neighbors(i).filter(j => !allied(i, j) && T(j).alive && !(S.truce[i + '_' + j] > S.week) && (j === S.me ? T(i).rel < -20 && !S.ev && !calm && !safe(i) && !guard : S.wars.length < 9 && !S.calm)).map(j => [j, odds(i, j)]).filter(x => x[1] > (x[0] === S.me ? 1.4 : 1.6)).sort((a, b) => SC.pol[b[0]].gdp * Math.min(3, b[1]) - SC.pol[a[0]].gdp * Math.min(3, a[1])); if (c.length) { declare(i, c[0][0]); busy[i] = busy[c[0][0]] = 1; } }
    }
    if (S.week > 6 && !calm && !guard && !S.ev && S.wars.filter(w => w.a === S.me || w.d === S.me).length < 2) { // qonşular özləri də hücuma gəlir
      const L = neighbors(S.me).filter(j => T(j).alive && !busy[j] && !safe(j) && !S.trade.includes(j) && T(j).rel < 25 && !(S.truce[j + '_' + S.me] > S.week) && power(j) > power(S.me) * .35).map(j => [j, odds(j, S.me)]).sort((a, b) => b[1] - a[1]), M = L.filter(x => !SC.pol[x[0]].tribe), D = M.length ? M : L, C = D[0], two = C && C[1] < .9 && D[1] && C[1] + D[1][1] > .8 && !allied(D[1][0], S.me) ? D[1] : null; // tək gücü çatmayan rəqib ikinci qonşu ilə birləşir
      if (C && (C[1] > .55 || two) && rnd() < (myWars().length ? .4 : 1) * clamp(.02 + .05 * C[1], .03, .12)) { const e = C[0], y = whyA(e); declare(e, S.me); warWith(e, S.me).nx = 1; if (two && !warWith(two[0], S.me)) { declare(two[0], S.me); warWith(two[0], S.me).nx = 3; news(`${nm(e)} and ${nm(two[0])} united against you: they will attack in 1–2 weeks`, 1); } else news(`${nm(e)} ${y} and is gathering troops at the border: it will attack in 1–2 weeks`, 1); }
    }
    if (S.agg > 55 && !calm && rnd() < .03) { const e = neighbors(S.me).find(j => !busy[j] && !safe(j) && power(j) > power(S.me) * .9 && !(S.truce[j + '_' + S.me] > S.week)); if (e !== undefined) declare(e, S.me); }
  }
  function tick(off) { if (S.over === 'lost') return; S.week++; cityTick(); { const a = power(S.me); economy(); const b = power(S.me); S.gr = (S.gr || 0) * .96 + .04 * clamp(a > 0 ? Math.log(Math.max(.01, b) / a) : 0, -.05, .1); } march(); if (!off) { world(); if (!S.over && goal() >= .5) { S.over = 'won'; news(`State ${EL()} is complete: half of the world is yours`, 1); } } }
  const share = () => { let s = 0; for (let i = 0; i < S.p.length; i++) s += power(i); return (power(S.me) + .5 * S.vas.reduce((a, v) => a + power(v.o), 0)) / s; };
  function offline(ms) { // oyunda olmayanda: 20 real dəqiqə = 1 həftə, ən çoxu 72 həftə
    const w = Math.min(72, Math.floor(ms / 12e5)); if (w < 1 || S.over === 'lost') return null; const m = S.m, a = { cash: m.cash, men: m.men, inv: Object.fromEntries(Object.entries(m.inv).map(([k, v]) => [k, v.n])) };
    for (let i = 0; i < w; i++) tick(1); return { w, cash: m.cash - a.cash, men: m.men - a.men, eq: Object.entries(m.inv).map(([k, v]) => [k, v.n - (a.inv[k] || 0)]).filter(x => x[1] > 0) };
  }

  /* ---- müharibə ---- */
  function declare(a, d) {
    S.wars.push({ a, d, w: 0, pr: 0, nx: 6, la: 0, ld: 0 });
    if (a === S.me) { S.agg = clamp(S.agg + 10, 0, 100); T(d).rel = -100; S.trade = S.trade.filter(x => x !== d); S.pacts = S.pacts.filter(x => x !== d); S.p.forEach((t, i) => { if (i !== a && i !== d) t.rel = clamp(t.rel - (allied(i, d) ? 35 : 3), -100, 100); });
      const P2 = S.ap.filter(x => x.includes(d)).map(([x, y]) => x === d ? y : x).find(j => !allied(j, S.me) && !warWith(j, S.me) && border(j, S.me).length); if (P2 !== undefined && rnd() < .5) { news(`${nm(P2)} joined the war for its ally ${nm(d)}`, 1); declare(P2, S.me); } }
    if (d === S.me) { T(a).rel = -100; S.trade = S.trade.filter(x => x !== a); }
    if (a === S.me || d === S.me) news(`${nm(a)} — ${nm(d)}: war has started`, 1); else news(`${nm(a)} — ${nm(d)}: war has started`);
  }
  function reach(p) { // hücum yolu: quru və ya dəniz
    if (P(p)[8].some(j => S.own[j] === S.me)) return { land: 1 };
    // Xəzər qapalı dənizdir; uzaqlıq həddi dövrdən asılıdır
    const cas = i => P(i)[2] > 46.4 && P(i)[2] < 55.6 && P(i)[3] > 36.2 && P(i)[3] < 48, km = (a, b) => { const r = Math.PI / 180, A = P(a), C = P(b), h = Math.sin((C[3] - A[3]) * r / 2) ** 2 + Math.cos(A[3] * r) * Math.cos(C[3] * r) * Math.sin((C[2] - A[2]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
    const far = year() < 1500 ? 1500 : year() < 1900 ? 6000 : 12000;
    if (!P(p)[6] || !provs(S.me).some(i => P(i)[6] && cas(i) === cas(p) && km(i, p) < far)) return null;
    let lift = 0; for (const k in S.m.inv) if (TYPES[k].lift) lift += S.m.inv[k].n * TYPES[k].lift; return { land: 0, lift };
  }
  /* hücumsuz müharibə elanı: '' mümkündür, yoxsa səbəb */
  function warNo(o) {
    if (o === S.me || !T(o)?.alive) return 'There is no such country'; if (warWith(S.me, o)) return 'You are already at war'; if (isLord(o)) return 'You pay tribute to this country: stop the tribute first'; if (vas(o)) return 'This country pays you tribute: set it free first'; if (allied(S.me, o)) return 'It is your ally: break the alliance first';
    const t = Math.max(S.truce[o + '_' + S.me] || 0, S.truce[S.me + '_' + o] || 0) - S.week; return t > 0 ? `The truce lasts ${t} more weeks` : '';
  }
  function warGo(o) { const e = warNo(o); if (e) return e; declare(S.me, o); return ''; }
  function canAttack(p) {
    const d = S.own[p]; if (d === S.me) return 'This province is yours'; if (isLord(d)) return 'You pay tribute to this country: stop the tribute first'; if (vas(d)) return 'This country pays you tribute: set it free first'; if (allied(S.me, d)) return 'It is an ally: break the alliance first'; if (S.truce[d + '_' + S.me] > S.week) return `The truce lasts ${S.truce[d + '_' + S.me] - S.week} more weeks`;
    const r = reach(p); if (!r) return 'You have no border with this province and cannot reach it by sea'; if (!r.land && r.lift < 100) return 'You need ships to attack by sea'; return '';
  }
  const nukes = o => { let s = 0; if (SC.mod) for (const c in NUKE) { const i = SC.pol.findIndex(q => q.iso === c); if (S.own[capOf(i)] === o) s += NUKE[c]; } return s; };
  function nukeBlock(o) { const w = nukes(o); if (!w || nukes(S.me) * 3 >= w) return 0; const need = Math.ceil(w / 4), have = S.m.inv.sam?.n || 0; return have >= need ? 0 : need; }
  const pcount = o => { let n = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) n++; return n; };
  // ordunun 60%-i vilayətlərdə durur: əhaliyə, sərhədə, paytaxta və relyefə görə; qalanı səyyar ordudur, paytaxta yaxın yerə daha çox çatır
  let gk = '', gw = {}; const hash = p => ((p * 2654435761) >>> 0) / 4294967296;
  function spread(o) {
    const key = S.me + '_' + S.y + '_' + S.week + '_' + S.wars.length; if (gk !== key) { gk = key; gw = {}; } const L = provs(o); if (gw[o]?.n === L.length) return gw[o]; const w = {}; let s = 0;
    for (const p of L) { const nb = P(p)[8], war = nb.some(j => S.own[j] !== o && warWith(S.own[j], o)), bor = nb.some(j => S.own[j] !== o); w[p] = Math.pow(SC.pp[p], .6) * (war ? 3 : bor ? 1.8 : 1) * (capOf(o) === p ? 3 : 1) * (.7 + .6 * hash(p)); s += w[p]; } return gw[o] = { n: L.length, w, s };
  }
  const posted = p => { const g = spread(S.own[p]); return .6 * g.w[p] / g.s; };
  /* rəqib hücum yerini duyur: S.fc[o] = {p: qoşun yığılan vilayət, g: 0–1 hazırlıq, f: orada olacaq ordu payı, t: başladığı həftə}; S.lk[p]: hücum pəncərəsini açdığınız həftə.
     Yığılan qoşun başqa vilayətlərdən gəlir, ona görə oralar zəifləyir. Son .3 pay yerli könüllülərdir. */
  const fstr = G => { let e = 0; for (const k in G.eq) if (TYPES[k].cat !== 'sea') e += G.eq[k] * TYPES[k].price * 10 * age(k, year()); return (G.men + e) * G.q; };
  const myStr = (p, o) => { const a = attPool(p); return fstr(myForce(a.men, a.eq)) + aides(o).reduce((s, h) => s + fstr(h.G), 0); };
  const nWar = o => Math.max(1, S.wars.filter(w => w.a === o || w.d === o).length * .8);
  function foresee(o) {
    const L = provs(o).filter(p => !canAttack(p)); S.fc ??= {}; if (!L.length) { delete S.fc[o]; return; }
    const lk = p => S.lk?.[p] !== undefined && S.week - S.lk[p] <= 6, W = L.map(p => [p, baseF(p).f * (1 - (S.bm?.[p] || 0))]), mn = Math.min(...W.map(x => x[1])), all = Math.max(1, S.m.men), c = S.fc[o], trust = Math.max(.4, 1.5 - .15 * (S.lkn || 0));
    const sc = ([p, f]) => mn / f + (lk(p) ? trust : 0) + (S.hits?.[p]?.me && S.week - S.hits[p].w <= 4 ? .6 : 0) + (capOf(o) === p ? .35 : 0) + Math.min(.6, P(p)[8].reduce((s, j) => s + (S.own[j] === S.me ? S.st[j]?.men || 0 : 0), 0) / all) + (c?.p === p ? .25 : 0) + rnd() * .08;
    const best = W.map(x => [x[0], sc(x)]).sort((a, b) => b[1] - a[1])[0][0]; let d = c;
    if (!d || S.own[d.p] !== o || (d.p !== best && (S.week - d.t >= 5 || (lk(best) && !lk(d.p))))) { d = S.fc[o] = { p: best, g: 0, t: S.week }; news(`${nm(o)} sensed where you will attack: it is gathering troops in ${P(best)[0]}`, 1); } else d.g = Math.min(1, d.g + .34);
    const f0 = baseF(d.p).f, u = fstr(force(o, 1, helpers(o, S.me))) * (1 - (S.bm?.[d.p] || 0)); d.f = clamp(1.4 * myStr(d.p, o) / Math.max(1, u), f0 * 1.15, Math.max(f0 * 1.15, 1.2 / nWar(o)));
  }
  function foresight(calm) {
    for (const p in S.lk) if (S.own[p] === S.me || S.week - S.lk[p] > 10) delete S.lk[p]; const E = new Set(calm ? [] : [...myWars().map(w => w.a === S.me ? w.d : w.a), ...Object.keys(S.lk || {}).map(p => S.own[p])]);
    for (const o in S.fc) if (!E.has(+o)) delete S.fc[o]; for (const o of E) if (o !== S.me && T(o).alive && !vas(o) && !allied(o, S.me)) foresee(o);
  }
  const look = p => { if (S.lk?.[p] !== S.week) S.lkn = (S.lkn || 0) + 1; (S.lk ??= {})[p] = S.week; };
  const massed = p => { const c = S.fc?.[S.own[p]]; return c && c.p === p ? { g: c.g, w: Math.ceil((1 - c.g) / .34 - .01) } : null; }; // UI üçün
  function baseF(p) {
    const o = S.own[p], n = pcount(o), c = P(capOf(o)), km = Math.hypot((P(p)[2] - c[2]) * Math.cos(c[3] * Math.PI / 180), P(p)[3] - c[3]) * 111, near = .45 + .55 * Math.exp(-km / 900), st = posted(p), mob = Math.min(S.reg ? .5 * power(S.me) / Math.max(.01, power(o)) : 9, clamp(1.5 / Math.sqrt(n), .14, .75) * near * (.85 + .3 * hash(p + 7)) * (capOf(o) === p ? 1.4 : 1)); return { st, mob, f: Math.min(.9, (st + mob) / nWar(o)) };
  }
  function garrisonOf(p) { // müdafiəçinin bu vilayətdəki qüvvəsi
    const o = S.own[p], { st, mob, f: f0 } = baseF(p), c = S.fc?.[o], f = !c?.f ? f0 : c.p === p ? f0 + Math.max(0, c.f - f0) * c.g : f0 * (1 - .45 * c.g * Math.min(1, c.f / .9)), g = force(o, f * (1 - (S.bm?.[p] || 0)), helpers(o, S.me)); g.here = Math.round(g.men * Math.min(1, (st + (c?.p === p ? mob * c.g : 0)) / (st + mob))); return g;
  }
  function force(o, f, h) { const t = T(o), men = t.men * f + (h?.men || 0) * f, val = t.val * f + (h?.val || 0) * f; return { name: nm(o), men: Math.max(80, Math.round(men)), eq: arsenal(val, t.q, year(), SC.ps), q: +(t.q * (.7 + .35 * t.mor / 100)).toFixed(3), y: year(), h: h?.l?.length || 0, mod: {} }; }
  const myForce = (men, eq) => ({ name: nm(S.me), men: Math.round(men), eq, q: +quality().toFixed(3), y: year(), mod: { ...S.m.mod } });
  const free = () => Math.max(0, Math.floor(S.m.men - garrison()));
  const biome = p => { const [, c, x, y] = P(p), a = Math.abs(y), d = (x > -17 && x < 60 && y > 15 && y < 33) || (x > 60 && x < 75 && y > 24 && y < 30) || (x > 118 && x < 142 && y < -20 && y > -31); return d ? 'desert' : a > 57 ? 'snow' : MOUNT.has(c) ? 'mount' : a < 14 ? 'jungle' : (x > 45 && x < 110 && y > 40 && y < 52) || (x > -105 && x < -95) ? 'steppe' : 'field'; };
  /* ölkə tam məğlub olanda qalan ordusu, texnikası və xəzinəsi sizə keçir (texnikanın dörddə biri zədəli) */
  const treas = o => (SC.pol[o].val * .5 + SC.pol[o].gdp * .008) * (1 - (T(o).tl || 0));
  function spoilOf(o) { const A = army(o), eq = {}; for (const k in A.eq) { const n = Math.floor(A.eq[k]), d = Math.round(n * .25); if (n > 0) eq[k] = [n - d, d]; } return { o, men: Math.round(Math.max(0, T(o).men)), eq, cash: treas(o) }; }
  function spoil(o) {
    const s = spoilOf(o), m = S.m; m.men += s.men; m.cash += s.cash; for (const k in s.eq) { const x = slot(k); x.n += s.eq[k][0]; x.d += s.eq[k][1]; }
    const n = Object.values(s.eq).reduce((a, x) => a + x[0] + x[1], 0); news(`The army of ${nm(o)} is now yours: ${PL(s.men.toLocaleString('en'), 'troops')}, ${n.toLocaleString('en')} equipment and its treasury`, 1); return S.sp = s;
  }
  function capture(win, p) {
    const los = S.own[p], wasCap = los !== S.me && capOf(los) === p; if (los === S.me && win !== los && S.dep === p) depLost(p); if (S.bun) delete S.bun[p]; if (S.fc?.[los]?.p === p) delete S.fc[los]; if (S.city?.[p] && los === S.me && win !== los) { delete S.city[p]; cv++; } S.own[p] = win; delete S.forts[p]; if (S.au) delete S.au[p]; if (S.tx) delete S.tx[p]; if (SC.own[p] === win) delete S.integ[p]; else S.integ[p] = .3;
    if (win !== S.me) delete S.integ[p];
    const left = pcount(los), all = SC.pol[los].pr.length, q = SC.pol[los], capLost = S.own[q.cap] !== los, m0 = los === S.me ? 1 : T(los).men / q.mil;
    if (win === S.me || los === S.me) news(`${P(p)[0]}: now controlled by ${nm(win)}`, 1);
    if (!left || (los !== S.me && capLost && (left <= all * .2 || (m0 < .08 && left <= all * .5)))) { // təslim: paytaxt düşsə də, torpağı və ordusu qalan ölkə vuruşmağa davam edir
      for (const i of provs(los)) { S.own[i] = win; if (win === S.me && SC.own[i] !== win) S.integ[i] = .3; }
      if (win === S.me) spoil(los); T(los).alive = 0; T(los).men = 0; S.wars = S.wars.filter(w => w.a !== los && w.d !== los); S.trade = S.trade.filter(x => x !== los); S.pacts = S.pacts.filter(x => x !== los);
      news(`${nm(los)} surrendered. Winner: ${nm(win)}`, win === S.me || los === S.me); if (los === S.me) S.over = 'lost'; if (win === S.me) S.won++; return 'fall';
    }
    if (wasCap) { const c = provs(los).sort((a, b) => SC.pg[b] - SC.pg[a])[0]; (S.cp ??= {})[los] = c; const t = T(los); t.men = Math.min(Math.max(t.men, q.mil * 1.2), t.men + q.mil * .1); t.mor = Math.max(t.mor, 55); news(`${nm(los)} does not surrender: it moved its capital to ${P(c)[0]} and raised new troops`, win === S.me); }
    return '';
  }
  // döyüş nəticəsi. lossMe/lossFoe: {men, eq:{k:n}}, itən hissənin bir qismi yaralı və zədəli olaraq qayıdır
  function settle({ p, foe, att, win, lossMe, lossFoe, deal }) {
    const m = S.m, t = T(foe), hos = Math.min(.95, .5 + .04 * m.bl.hos + .01 * citySum().xes), back = Math.round(lossMe.men * hos), w = warWith(S.me, foe);
    { const L = joinP(), all = attPool(p); for (const j of L) { const u = S.st[j]; u.men = Math.max(0, Math.floor(u.men - lossMe.men * u.men / Math.max(1, all.men))); for (const k in u.eq) u.eq[k] = Math.max(0, Math.floor(u.eq[k] - (lossMe.eq[k] || 0) * u.eq[k] / Math.max(1, all.eq[k]))); } }
    m.men = Math.max(100, m.men - lossMe.men); if (back) m.wnd.push([back, 6]); const dm = {};
    for (const k in lossMe.eq) { const n = Math.min(slot(k).n, Math.round(lossMe.eq[k])), d = Math.round(n * .55); slot(k).n -= n; slot(k).d += d; dm[k] = [n, d]; }
    const Z = !att && S.ev?.e === foe ? (S.ev.h || []).filter(j => T(j).alive) : [], zs = j => T(j).men * T(j).q, zt = zs(foe) + Z.reduce((s, j) => s + zs(j), 0), z0 = Z.length ? zs(foe) / zt : 1; for (const j of Z) T(j).men = Math.max(50, T(j).men - lossFoe.men * .8 * t.q / T(j).q * zs(j) / zt); t.men = Math.max(50, t.men - lossFoe.men * .8 * z0); let v = 0; for (const k in lossFoe.eq) v += lossFoe.eq[k] * TYPES[k].price * SC.ps * t.q * t.q; for (const j of Z) T(j).val = Math.max(T(j).val * .05, T(j).val - v * .8 * (1 - z0) / Z.length); t.val = Math.max(t.val * .05, t.val - v * .8 * z0);
    if (!deal) { m.mor = clamp(m.mor + (win ? 6 : -9), 10, 100); t.mor = clamp(t.mor + (win ? -9 : 6), 10, 100); } m.ql = Math.min(1.5, m.ql + (win ? .015 : .005));
    if (w) { const mine = w.a === S.me; w[mine ? 'la' : 'ld'] += lossMe.men; w[mine ? 'ld' : 'la'] += lossFoe.men; w.nx = Math.max(w.nx, w.w + 3); }
    // qənimət: məğlub ordunun texnikasının bir hissəsi və vilayətin xəzinəsi
    const took = [], loot = { cash: 0, eq: {} }, c0 = m.cash;
    if (win && !deal) { for (const k in lossFoe.eq) { if (TYPES[k].cat === 'sea') continue; const n = lossFoe.eq[k] * (TYPES[k].air ? .06 : .2), a = Math.floor(n * .4 + rnd()), d = Math.round(n * .6); m.cash += lossFoe.eq[k] * TYPES[k].price * SC.ps * t.q * t.q * .03; if (a + d) { slot(k).n += a; slot(k).d += d; loot.eq[k] = [a, d]; } } if (att) m.cash += SC.pg[p] * .025 + (SC.pol[foe].cap === p ? SC.pol[foe].val * .2 : 0); }
    m.cash = Math.min(m.cash, c0 + SC.pol[S.me].val * .15 + (att && win && SC.pol[foe].cap === p ? SC.pol[foe].val * .2 : 0));
    let end = '';
    if (win) count(att ? 'win' : 'def');
    if (att && win) { const nb = capOf(foe) === p ? nukeBlock(foe) : 0; if (nb) { end = 'nuke'; S.m.cash += SC.pol[foe].gdp * .03; stop(foe); news(`${nm(foe)} threatened with nuclear weapons: forced peace, you received compensation`, 1); } else { S.agg = clamp(S.agg + 3, 0, 100); end = capture(S.me, p); if (!end) { const more = P(p)[8].filter(j => S.own[j] === foe && capOf(foe) !== j).sort((x, y) => SC.pp[x] - SC.pp[y]).slice(0, Math.min(4, Math.floor(pcount(foe) / 80))); for (const j of more) { S.own[j] = S.me; delete S.forts[j]; if (SC.own[j] === S.me) delete S.integ[j]; else S.integ[j] = .3; took.push(j); } if (took.length) news(`Surrendered without a fight: ${took.map(j => P(j)[0]).join(', ')}`, 1); } } }
    if (!att && !win) end = capture(foe, p) || 'lostp';
    if (!att) S.ev = null; if (deal) { m.cash += deal.cash || 0; if (deal.cash > 0) { t.val = Math.max(t.val * .5, t.val - deal.cash); if (w) w.gx = S.week + 12; } if (deal.peace) { stop(foe); news(`Peace was made with ${nm(foe)} on the battlefield`, 1); if (deal.vas) bind(foe, 50); } } trim(); const sp = end === 'fall' && att ? S.sp : null; loot.cash = m.cash - c0 - (sp ? sp.cash : 0); return { back, dm, end, loot, took, sp };
  }
  const stop = o => { S.wars = S.wars.filter(w => !((w.a === S.me && w.d === o) || (w.d === S.me && w.a === o))); S.truce[o + '_' + S.me] = S.week + 40; if (S.ev?.e === o) S.ev = null; };
  function peaceInfo(o) { const w = warWith(S.me, o); if (!w) return { ok: false, pay: 0, no: 1 }; const mine = w.a === S.me ? w.la : w.ld, th = w.a === S.me ? w.ld : w.la, adv = (th - mine) / (th + mine + 1), r = power(S.me) / Math.max(.01, power(o)); return { ok: (r > .35 && w.w > 3) || w.w > 8, pay: adv > 0 || r > 1.3 ? 0 : SC.pol[S.me].val * .15 * (1 - adv) }; }
  function peace(o) { const x = peaceInfo(o); if (x.no) return 'This war is already over'; if (!x.ok) return 'The enemy does not agree to peace now'; if (!pay(x.pay)) return NO; stop(o); news(`Peace made with ${nm(o)}`, 1); return ''; }
  // döyüşün ortasında anlaşma. r: meydandakı qüvvə nisbəti (siz / düşmən), lost: düşmənin itirdiyi hissə
  function terms({ foe, p, att, r, lost }) {
    const L = [], me = SC.pol[S.me].val, his = SC.pol[foe].val, add = (k, t, d, o) => L.push({ k, t, d, cash: 0, ...o });
    const w = warWith(S.me, foe), paid = w?.gx > S.week; // düşmən yalnız ciddi itkidən sonra və 12 həftədə bir dəfə pul verir
    if (r >= 1.25 && lost >= .2 && !paid) { const g = Math.min(his * .06, me * .1) * Math.min(1.6, r - .4); if (att && r >= 2 && lost >= .4 && !(capOf(foe) === p)) add('prov', `${P(p)[0]} should surrender`, 'The province becomes yours without a fight, the war goes on', {}); add('gain', 'They pay and the battle stops', 'Both armies withdraw, the war goes on', { cash: g }); add('gpeace', 'They pay and we make peace', 'The war ends with a 40-week truce', { cash: g * .5, peace: 1 }); if (lost >= .35 && power(foe) < power(S.me) * .5) add('vas', 'They pay tribute and we make peace', 'Pays you 40% of its military budget every week', { peace: 1, vas: 1 }); }
    else if (r >= .75) { add('stop', 'Let\'s stop the battle', 'Both armies withdraw, the war goes on', {}); add('peace', 'Let\'s make peace', 'The war ends with a 40-week truce', { cash: r >= 1.25 ? 0 : -me * .04, peace: 1 }); }
    else { const c = me * .05 * Math.min(2, .75 / Math.max(.2, r)); add('pay', 'We pay and the battle stops', att ? 'Your army withdraws safely' : 'The enemy withdraws, the province stays yours', { cash: -c }); add('peace', 'We pay and make peace', 'The war ends with a 40-week truce', { cash: -c * 1.8, peace: 1 }); }
    return L;
  }
  // üstün olanda düşmən sülh üçün torpaq verir: sərhəddən başlayaraq
  function cede(o) {
    const w = warWith(S.me, o), r = power(o) / Math.max(.01, power(S.me)); if (!w || w.w < 10 || r > .45) return []; const n = pcount(o), k = r < .05 ? n : Math.min(n - 1, Math.max(1, Math.round(n * .4 * (1 - r / .5)))), out = [], seen = new Set(border(S.me, o)), q = [...seen], cap = capOf(o);
    while (q.length && out.length < k) { const p = q.shift(); if (p !== cap || k === n) out.push(p); for (const j of P(p)[8]) if (S.own[j] === o && !seen.has(j)) { seen.add(j); q.push(j); } } return out;
  }
  function demand(o) {
    const L = cede(o); if (!L.length) return 'The enemy does not agree to give land yet'; const all = L.length >= pcount(o) || power(o) < power(S.me) * .05; S.agg = clamp(S.agg + 8, 0, 100);
    if (all) { const m0 = T(o).men; capture(S.me, capOf(o)); if (T(o).alive) T(o).men = m0; for (const i of provs(o)) { S.own[i] = S.me; S.integ[i] = .3; } if (T(o).alive) { spoil(o); T(o).alive = 0; T(o).men = 0; S.won++; S.wars = S.wars.filter(w => w.a !== o && w.d !== o); news(`${nm(o)} surrendered`, 1); } return ''; }
    for (const p of L) { S.own[p] = S.me; delete S.forts[p]; if (SC.own[p] === S.me) delete S.integ[p]; else S.integ[p] = .3; } stop(o); news(`Peace with ${nm(o)}: ${PL(L.length, 'provinces')} are now yours`, 1); return '';
  }
  /* ittifaq: ortaq düşmən, ticarət və güc şərti yüngülləşdirir; çatmayan münasibət hədiyyə ilə alınır */
  const AID = 18, foesOf = o => S.wars.filter(w => w.a === o || w.d === o).map(w => w.a === o ? w.d : w.a);
  const aidCost = o => Math.min(SC.pol[o].gdp * .0004, SC.pol[S.me].val * .03) + SC.pol[S.me].val * .003;
  function aid(o) { if (!pay(aidCost(o))) return NO; T(o).rel = clamp(T(o).rel + AID, -100, 100); const v = vas(o); if (v) v.l = Math.min(100, v.l + 15); if (S.rj?.[o]) S.rj[o].w -= 4; return ''; }
  /* ölkə təklifi rədd edə bilər: S.rj[ölkə] = {w: bu həftəyədək qəti yox, y: səbəb}. Ticarət, ortaq düşmən və yaxşı münasibət ehtimalı azaldır */
  const rjOf = o => S.rj?.[o] ? Math.max(0, S.rj[o].w - S.week) : 0;
  function noWhy(o) {
    const F = foesOf(S.me), R = [[.12, 'it does not want an alliance with anyone yet']], big = F.find(f => power(f) > power(S.me) * 1.3), fr = F.find(f => allied(o, f)), rel = T(o).rel;
    if (rel < 10) R.push([Math.min(.3, .1 + (10 - rel) / 400), 'your relations are bad']); if (power(S.me) < power(o) * .4) R.push([.15, 'it thinks you are weak']); if (fr !== undefined) R.push([.2, `it is friends with your enemy ${nm(fr)}`]); else if (big !== undefined) R.push([.13, `it does not want to join the war with ${nm(big)}`]); if (S.agg > 60) R.push([.12, 'it fears your aggressive policy']);
    const p = R.reduce((a, x) => a + x[0], 0) - (S.trade.includes(o) ? .1 : 0) - (F.some(f => warWith(f, o)) ? .15 : 0) - (rel > 60 ? .1 : 0); return { p: clamp(p, .04, .65), y: R.sort((a, b) => b[0] - a[0])[0][1] };
  }
  function refuse(o) { const { p, y } = noWhy(o); if (rnd() >= p) return ''; (S.rj ??= {})[o] = { w: S.week + 8, y }; delete S.env[o]; return `${nm(o)} refused the alliance: ${y}`; }
  function pactInfo(o) {
    const F = foesOf(S.me), nb = neighbors(o), rs = []; let need = 25; if (F.some(f => warWith(f, o) || nb.includes(f))) { need -= 15; rs.push('common enemy'); } if (S.trade.includes(o)) { need -= 10; rs.push('trade'); } if (power(S.me) > power(o)) { need -= 5; rs.push('your strength'); } if (S.agg > 60) { need += 10; rs.push('your aggression (raises the price)'); }
    if (F.some(f => allied(o, f))) { need += 15; rs.push('its treaty with your enemy (raises the price)'); } if (leftBy(o)) { need += 15; rs.push('it left you recently (raises the price)'); }
    const no = warWith(o, S.me) ? 'You are at war with it: make peace first' : isLord(o) ? 'You pay it tribute: stop the tribute first' : vas(o) ? 'It already pays you tribute' : S.pacts.length >= 15 ? 'You can have at most 15 alliances: break one' : rjOf(o) ? `It refused: ${S.rj[o].y}. Offer again in ${PL(rjOf(o), 'weeks')}` : '', gap = Math.max(0, need - T(o).rel);
    return { need, no, rs, cost: Math.min(5, Math.ceil(gap / AID)) * aidCost(o), w: clamp(2 + Math.ceil(gap / 15), 3, 10), env: S.env[o] || 0, yes: 1 - noWhy(o).p };
  }
  /* müttəfiq birdən ittifaqdan çıxa bilər. leftBy: sizi tərk edib və hələ qayıtmayıb. Səbəb nə qədər çoxdursa, ehtimal o qədər böyükdür */
  const leftBy = o => (S.brk?.[pk2(o, S.me)] || 0) > S.week, breakP = (a, b, w) => { (S.brk ??= {})[pk2(a, b)] = S.week + w; S.ap = S.ap.filter(([x, y]) => pk2(x, y) !== pk2(a, b)); };
  function quitWhy(o) {
    const F = foesOf(S.me), R = [[.25, 'it put its own interest first']], big = F.find(f => power(f) > power(S.me) * 1.3); if (big !== undefined) R.push([.8, `it does not want to join the war with ${nm(big)}`]); const fr = F.find(f => allied(o, f)); if (fr !== undefined) R.push([.8, `it is friends with your enemy ${nm(fr)}`]);
    if (S.agg > 60) R.push([.5, 'it fears your aggressive policy']); if (S.m.mor < 40) R.push([.4, 'it thinks your country is weak']); if (T(o).rel < 30) R.push([.4, 'your relations are cold']); const s = R.reduce((a, x) => a + x[0], 0) * (S.trade.includes(o) ? .5 : 1) * (T(o).rel > 80 ? .6 : 1); return { s, why: R.sort((a, b) => b[0] - a[0])[0][1] };
  }
  function quit(o) { // müttəfiq sizi tərk edir
    const { why } = quitWhy(o); S.pacts = S.pacts.filter(x => x !== o); breakP(o, S.me, 52); T(o).rel = Math.min(T(o).rel, 10) - (rnd() < .3 ? 35 : 0); (S.lf ??= []).unshift({ o, w: S.week, why }); S.lf.length = Math.min(S.lf.length, 6); hopK = ''; news(`${nm(o)} suddenly left the alliance: ${why}`, 1);
  }
  function quits(calm) {
    for (const k in S.brk) if (S.brk[k] <= S.week) delete S.brk[k];
    if (!calm && S.week > 12) { const L = SC.pol.map((q, i) => i).filter(i => i !== S.me && T(i).alive && !vas(i) && !isLord(i) && allied(i, S.me) && S.week - (S.pw?.[i] ?? -99) > 12).map(i => [i, quitWhy(i).s]); const s = L.reduce((a, x) => a + x[1], 0); if (s && !(S.lf?.[0] && S.week - S.lf[0].w < 10) && rnd() < Math.min(.045, .012 * s)) { let r = rnd() * s; quit((L.find(x => (r -= x[1]) <= 0) || L[0])[0]); } }
    // rəqiblərin öz ittifaqları da dağılır, ən çox da müharibə vaxtı
    let c = S.ap.length && rnd() < .03 ? S.ap[Math.floor(rnd() * S.ap.length)] : null; if (!c && SC.mod && rnd() < .04) { const W = S.wars.flatMap(w => [w.a, w.d]).filter(i => i !== S.me && T(i).alive), a = W.length && rnd() < .6 ? W[Math.floor(rnd() * W.length)] : Math.floor(rnd() * S.p.length); if (a !== S.me && T(a).alive) { const C = SC.pol.map((q, i) => i).filter(b => b !== a && b !== S.me && T(b).alive && treaty(a, b)); if (C.length) c = [C[Math.floor(rnd() * C.length)], a]; } }
    if (c) { breakP(c[0], c[1], 52); news(`${nm(c[0])} suddenly left its alliance with ${nm(c[1])}`, foesOf(S.me).includes(c[1]) || foesOf(S.me).includes(c[0]) ? 1 : 0); }
  }
  function ally(o, need) { if (S.brk) delete S.brk[pk2(o, S.me)]; (S.pw ??= {})[o] = S.week; T(o).rel = Math.max(T(o).rel, need); S.pacts.push(o); delete S.env[o]; news(`Military alliance formed with ${nm(o)}`, 1); }
  function pact(o) {
    if (S.pacts.includes(o)) { S.pacts = S.pacts.filter(x => x !== o); T(o).rel = Math.min(T(o).rel, -10); return ''; }
    const x = pactInfo(o); if (x.no) return x.no; if (S.m.cash < x.cost) return NO; const r = refuse(o); if (r) { news(r, 1); return x.cost ? r + '. You keep your money' : r; } if (!pay(x.cost)) return NO; ally(o, x.need); return '';
  }
  /* pulsuz yol: elçi göndər, bir neçə həftəyə ittifaq bağlanır. S.env = {ölkə: qalan həftə} */
  function envoy(o) { const x = pactInfo(o); if (x.no) return x.no; if (S.env[o]) return `The envoy is on the way, ${PL(S.env[o], 'weeks')} left`; if (Object.keys(S.env).length >= 3) return 'You can send 3 envoys at once: wait for one to return'; S.env[o] = x.w; return ''; }
  function envoys() { for (const k of Object.keys(S.env)) { const o = +k; if (!T(o).alive || S.pacts.includes(o)) { delete S.env[k]; continue; } if (--S.env[k] > 0) continue; delete S.env[k]; const x = pactInfo(o); if (x.no) news(`${nm(o)}: the envoy came back empty-handed. ${x.no}`, 1); else { const r = refuse(o); r ? news(r, 1) : ally(o, x.need); } } }
  /* xərac: S.vas = [{o, r: hərbi büdcəsinin payı, l: sədaqət 0–100}] */
  const vas = o => S.vas.find(v => v.o === o && T(o).alive), RATE = [.2, .4, .6];
  const vasPay = v => T(v.o).alive ? SC.pol[v.o].val * Math.min(1.5, pcount(v.o) / SC.pol[v.o].pr.length) * v.r / 52 : 0;
  function vasInfo(o) {
    const w = warWith(o, S.me), r = power(o) / Math.max(.01, power(S.me)), lim = w ? .5 : .3; let prot = 0; if (SC.mod) SC.pol.forEach((q, j) => { if (j !== o && j !== S.me && T(j).alive && treaty(o, j) && !allied(j, S.me)) prot += power(j) * .3; });
    const no = isLord(o) ? 'You pay it tribute' : vas(o) ? 'It already pays you tribute' : S.pacts.includes(o) || allied(o, S.me) ? 'It is your ally' : S.ev?.e === o ? 'Beat off the attack first' : w && w.w < 8 ? `It does not think of surrender yet: it will fight ${8 - w.w} more weeks` : r > lim ? `It is strong: its power must be below ${Math.round(lim * 100)}% of yours (now ${Math.round(r * 100)}%)` : prot > power(S.me) ? 'A strong alliance protects it' : !w && !provs(o).some(p => reach(p)) ? 'It is too far away and does not fear you' : '';
    return { no, pay: vasPay({ o, r: RATE[1] }) };
  }
  function bind(o, l) { S.vas = S.vas.filter(v => v.o !== o); stop(o); S.vas.push({ o, r: RATE[1], l }); delete S.av[o]; if (S.dm?.o === o) S.dm = null; if (isLord(o)) S.lord = null; T(o).rel = Math.max(T(o).rel, -20); S.agg = clamp(S.agg + Math.min(5, 12 * power(o) / Math.max(.01, power(S.me))), 0, 100); news(`${nm(o)} started paying you tribute`, 1); }
  function vassal(o) { const x = vasInfo(o); if (x.no) return x.no; bind(o, warWith(o, S.me) ? 50 : 60); return ''; }
  function vasRate(o, i) { const v = vas(o); if (!v || !RATE[i]) return 'This country does not pay tribute'; v.r = RATE[i]; return ''; }
  function vasFree(o) { S.vas = S.vas.filter(v => v.o !== o); T(o).rel = clamp(T(o).rel + 30, -100, 100); news(`${nm(o)} was freed from tribute`, 1); return ''; }
  const vasDrift = v => (v.r <= .2 ? .4 : v.r <= .4 ? -.12 : -.7) - (power(v.o) > power(S.me) * .6 ? .8 : 0) - (S.agg > 60 ? .2 : 0);

  /* Tarixi döyüşlər: qoşun sayları müasir təxminlərin ortasıdır */
  const H = [
    ['gau', -331, 'Gaugamela', 'Macedonia', 'Achaemenids', 47000, 90000, 'desert', 'Alexander III faced the far larger army of Darius. Macedonian cavalry rode into the gap in the centre and Darius fled.'],
    ['can', -216, 'Cannae', 'Carthage', 'Roma', 50000, 86000, 'field', 'Hannibal pulled back his centre and surrounded the Roman legions from both flanks.'],
    ['mal', 1071, 'Manzikert', 'Seljuks', 'Byzantium', 25000, 40000, 'mount', 'Alp Arslan lured Emperor Romanos IV into a trap with a feigned retreat.'],
    ['ank', 1402, 'Ankara', 'Timurids', 'Ottomans', 140000, 85000, 'steppe', 'Timur cut off the water supply and Bayezid the Thunderbolt was captured.'],
    ['ist', 1453, 'Constantinople', 'Ottomans', 'Byzantium', 80000, 8000, 'field', 'Mehmed II moved his ships overland into the Golden Horn. The walls fell after a 53-day siege.'],
    ['cal', 1514, 'Chaldiran', 'Ottomans', 'Safavids', 80000, 50000, 'mount', 'The cannons of Selim I stopped the Qizilbash cavalry of Shah Ismail.'],
    ['aus', 1805, 'Austerlitz', 'France', 'Russia and Austria', 70000, 85000, 'snow', 'Napoleon made his right flank look weak on purpose, then took the Pratzen Heights.'],
    ['wat', 1815, 'Waterloo', 'Britain and Prussia', 'France', 118000, 73000, 'field', 'Wellington held the ridge and the Prussian army arrived in the evening.'],
    ['sta', 1942, 'Stalingrad, “Uranus”', 'USSR', 'Germany and allies', 1143000, 1040000, 'snow', 'Soviet troops struck from two sides and surrounded the 6th Army.']
  ].map(a => ({ id: a[0], y: a[1], name: a[2], a: a[3], b: a[4], na: a[5], nb: a[6], bi: a[7], txt: a[8] }));
  const MIX = { cal: [{ can: 1.5, cav: .6 }, { cav: 1.8 }] };
  function histForce(h, s) { const n = s === 'a' ? h.na : h.nb, o = s === 'a' ? h.nb : h.na, by = {}, eq = {}, ks = types(h.y).filter(k => !TYPES[k].sp); for (const k of ks) if (TYPES[k].cat !== 'sea') by[k] = .5 / ks.length; const mx = MIX[h.id]?.[s === 'a' ? 0 : 1] || by; for (const k in mx) eq[k] = Math.round(n * mx[k] * .4 / (TYPES[k].price * 10)) || 1; const base = h.na / h.nb < 1.08 ? 1.35 * h.nb / h.na : 1; return { name: h[s], men: n, eq, q: s === 'a' ? +Math.min(2, base).toFixed(2) : 1, y: h.y, mod: {} }; }

  return { init, scenario, era, types, arsenal, start, pack, load, get S() { return S; }, get SC() { return SC; }, set log(f) { log = f; }, close() { S = null; }, year, nm, P, provs, treaty, allied, gdp, pgdp, popOf, popP, FD, fdE, fdK, invest, investAuto, gdpInvest, gdpGain, rename, weaken, evForce, gdpTo, giB, grow: () => baseGrow() + myGrow(), garrison, quality, power, army, aides, join, hurt, diverters, pool, attPool, defPool, joinP, moveTime, move, trim, scPower, price, warWith, myWars, B, buildCost, budget, build, advert, adCost, trade, loan, loanMax, devCost, develop, fortCost, fortify, frontier, SITE, SITEQ, siteName, siteLv, sitesFor, siteInc, siteCost, siteAll, siteOrd, siteNo, site, siteBest, siteBulk, box, boxTake, levy, levyGain, levyWait, recruitInfo, recruit, mercInfo, merc, capOf, capCost, capOrd, moveCap, CAPN, caps, capAdds, capAddCost, addCap, mainCap, dropCap, risk, rebs, rebSt, rebCost, rebForce, rebPay, rebPolice, rebWays, rebWay, auOff, rebEnd, odds, milOf, bombNo, bombKit, bombPlan, bomb, bombFrom, foresight, look, massed, fstr, CB, CD, CN, cityBase, ctName, cityLv, city, citySum, cityCost, cityW, cityQ, decCost, cityNo, cityUp, cityFast, cityRush, cityMove, cityDel, cityDec, leftBy, quitWhy, quit, depot, bunk, bunkCost, eqAt, safety, safest, depMove, shelter, growRate, growVal, nextType, gvs, gvTake, gvSwap, lvl, lvNeed, ceil, count, market, known, makeW, navy, seller, importEq, reborn, dismiss, cost, order, repairCost, repair, sell, modCost, modern, tick, share, goal, EL, offline, declare, warNo, warGo, spoilOf, bombHit, towns, townOf, twnInfo, twnTake, lordCost, lordBuy, vasOf, alliesOf, reach, canAttack, nukeBlock, nukes, garrisonOf, force, myForce, free, biome, settle, peaceInfo, peace, cede, demand, terms, aidCost, aid, pact, pactInfo, envoy, isLord, dmPay, dmYes, dmNo, lordFree, lordStop, ofYes, ofNo, vas, vasPay, vasInfo, vassal, vasRate, vasFree, vasDrift, RATE, foesOf, neighbors, eqOf, capture, H, histForce, news };
})();


/* sound.js */
// Səslər: hamısı brauzerdə yaradılır, fayl yüklənmir.
const Snd = (() => {
  let ac = null, out = null, fx = null, mu = null, nb = null, an = null, on = 1, ms = 1, next = 0, beat = 0, mood = '', lastB = 0, deg = 4; const seen = new Set();
  try { on = localStorage.getItem('taley-ses') !== '0' ? 1 : 0; ms = localStorage.getItem('taley-mus') !== '0' ? 1 : 0; } catch { }
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => { }); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); const c = ac.createDynamicsCompressor(); c.threshold.value = -18; c.ratio.value = 6; out = ac.createGain(); out.gain.value = on ? .8 : 0; an = ac.createAnalyser(); out.connect(c).connect(an).connect(ac.destination); fx = ac.createGain(); fx.connect(out); mu = ac.createGain(); mu.gain.value = ms ? .5 : 0; mu.connect(out);
    nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const env = (v, t, a, d, to) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(to || fx); return g; };
  function noise(v, t, d, type, f0, f1, q = .8, a = .002, to) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = nb; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1 || f0, t + d); s.connect(f).connect(env(v, t, a, d, to)); s.start(t, Math.random() * 1.2, d + a + .05); }
  function tone(v, t, d, w, f0, f1, a = .004, to) { const o = ac.createOscillator(); o.type = w; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d); o.connect(env(v, t, a, d, to)); o.start(t); o.stop(t + a + d + .05); }
  const R = (a, b) => a + Math.random() * (b - a);
  const P = {
    click: (v, t) => { tone(.12 * v, t, .05, 'triangle', 520, 380); }, err: (v, t) => { tone(.16 * v, t, .12, 'square', 170, 120); tone(.14 * v, t + .13, .16, 'square', 130, 95); },
    coin: (v, t) => { tone(.14 * v, t, .12, 'triangle', 1320); tone(.16 * v, t + .07, .3, 'triangle', 1760); }, build: (v, t) => { for (const k of [0, .17, .34]) { noise(.3 * v, t + k, .05, 'bandpass', 1500, 900, 3); tone(.25 * v, t + k, .08, 'triangle', 240, 160); } },
    musket: (v, t) => { noise(.5 * v, t, .16, 'bandpass', R(1100, 1500), 380, .6); tone(.35 * v, t, .09, 'sine', 170, 60); }, rifle: (v, t) => { noise(.45 * v, t, .08, 'highpass', R(1100, 1600), 700, .6); tone(.22 * v, t, .06, 'sine', 210, 80); },
    mg: (v, t) => { for (let i = 0; i < 4; i++) P.rifle(v * .7, t + i * .075); }, arrow: (v, t) => { noise(.22 * v, t, .22, 'bandpass', R(2600, 3400), 1100, 2.5, .02); tone(.12 * v, t, .06, 'triangle', 300, 190); },
    sword: (v, t) => { const f = R(1700, 2300); for (const k of [1, 1.47, 2.18, 2.9]) tone(.07 * v, t, .2, 'triangle', f * k); noise(.12 * v, t, .04, 'highpass', 4000, 3000); }, gallop: (v, t) => { for (const k of [0, .1, .19]) { tone(.3 * v, t + k, .06, 'sine', 120, 60); noise(.1 * v, t + k, .04, 'lowpass', 700, 300); } },
    cannon: (v, t) => { tone(.9 * v, t, .45, 'sine', 110, 32); noise(.6 * v, t, .5, 'lowpass', 1400, 90); }, boom: (v, t) => { tone(.8 * v, t, .7, 'sine', 80, 26); noise(.75 * v, t, .9, 'lowpass', 900, 60); noise(.2 * v, t + .05, .5, 'bandpass', 2400, 500); },
    whistle: (v, t) => { tone(.09 * v, t, 1.15, 'sine', 1500, 480, .1); }, engine: (v, t) => { tone(.13 * v, t, .5, 'sawtooth', 58, 50, .1); noise(.14 * v, t, .5, 'lowpass', 260, 180, 1, .1); }, jet: (v, t) => { noise(.3 * v, t, 1.1, 'bandpass', 500, 1700, 1.2, .4); }, rotor: (v, t) => { for (let i = 0; i < 6; i++) noise(.22 * v, t + i * .09, .05, 'lowpass', 300, 120); },
    horn: (v, t) => { for (const [k, f, d] of [[0, 220, .35], [.4, 220, .2], [.65, 330, .8]]) { tone(.13 * v, t + k, d, 'sawtooth', f, 0, .04); tone(.1 * v, t + k, d, 'square', f / 2, 0, .05); } },
    win: (v, t) => { [[0, 392], [.16, 523], [.32, 659], [.5, 784], [.78, 659], [.94, 1047]].forEach(([k, f]) => { tone(.15 * v, t + k, k > .9 ? .9 : .28, 'sawtooth', f, 0, .02); tone(.12 * v, t + k, k > .9 ? 1 : .3, 'triangle', f / 2); }); for (const k of [0, .5, .94]) P.drum(1.4 * v, t + k); }, lose: (v, t) => { [[0, 330], [.35, 294], [.7, 262], [1.1, 196]].forEach(([k, f]) => { tone(.13 * v, t + k, .6, 'sawtooth', f, f * .98, .05); tone(.14 * v, t + k, .7, 'sine', f / 2); }); },
    drum: (v, t, to) => { tone(.6 * v, t, .22, 'sine', 130, 55, .003, to); noise(.12 * v, t, .05, 'lowpass', 900, 300, .8, .002, to); }, tek: (v, t, to) => { noise(.2 * v, t, .05, 'bandpass', 2300, 1700, 3, .002, to); tone(.1 * v, t, .04, 'triangle', 620, 480, .002, to); },
    pluck: (v, t, to, f) => { tone(.2 * v, t, .9, 'triangle', f, 0, .004, to); tone(.07 * v, t, .4, 'sawtooth', f * 2.003, 0, .003, to); }
  };
  function play(n, v = 1, dt = 0) { if (!on || !ac || ac.state !== 'running' || !P[n]) return; P[n](v, ac.currentTime + .005 + dt); }
  /* musiqi: döyüşdə nağara, xəritədə sakit simli alət */
  const SC = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16], PAT = [2, 0, 1, 2, 1, 0, 2, 0, 1, 1, 2, 1];
  function music(m) {
    if (!on || !ms || !ac || ac.state !== 'running') { mood = ''; return; } const t = ac.currentTime; if (m !== mood || next < t - .5) { mood = m; next = t + .15; beat = 0; } if (!m) return;
    while (next < t + .35) { if (m === 'war') { const k = PAT[beat % 12]; if (k === 2) P.drum(.75, next, mu); else if (k) P.tek(.7, next, mu); if (beat % 24 === 0) { tone(.1, next, 3.6, 'sawtooth', 73.4, 0, .5, mu); tone(.07, next, 3.6, 'sine', 110, 0, .5, mu); } next += .165; } else { if (Math.random() < .72) { deg = Math.min(9, Math.max(0, deg + Math.round(R(-2.3, 2.3)))); P.pluck(.55, next, mu, 146.8 * 2 ** (SC[deg] / 12)); } if (beat % 8 === 0) P.pluck(.6, next, mu, 73.4); next += beat % 4 === 3 ? .8 : .4; } beat++; }
  }
  // döyüş meydanı: kim atırsa, onun səsi; görünən yerə yaxın olan daha bərkdir
  function battle(b, v) {
    if (!on || !ac || ac.state !== 'running') return; const near = (x, y) => Math.min(1, Math.max(.25, 1.15 - Math.hypot(x - v.x, y - v.y) / 1100));
    for (const s of b.sv || []) { const k = s.t + ':' + s.s, z = k + 'z'; if (!seen.has(k)) { seen.add(k); for (let i = 0; i < Math.min(4, s.g.length); i++) play('cannon', .9, i * .08); play('whistle', 1, .15); } if (s.z && !seen.has(z)) { seen.add(z); for (let i = 0; i < 4; i++) play('boom', near(s.x, s.y), i * .13); } } if (seen.size > 60) seen.clear();
    const n = performance.now(); if (n - lastB < 95) return; lastB = n; const L = b.u.filter(u => !u.out && u.fr), M = b.u.filter(u => !u.out && u.mv), pk = A => A[Math.floor(Math.random() * A.length)];
    if (L.length && Math.random() < .3 + L.length * .04) { const u = pk(L), t = TYPES[u.k], y = b.f[u.side].y, w = near(u.x, u.y) * .7; if (u.k === 'inf') play(y < 1500 ? 'sword' : y < 1890 ? 'musket' : 'rifle', w, Math.random() * .05); else if (u.k === 'arc') play('arrow', w); else if (t.r < 60 && !t.air) play('sword', w); else if (u.k === 'mg' || u.k === 'aca' || u.k === 'ifv' || u.k === 'pl1' || u.k === 'pl2') play('mg', w); else if (u.k === 'cat') play('arrow', w * 1.6); else if (Math.random() < .5) play('cannon', w * .75); }
    if (M.length && Math.random() < .16) { const u = pk(M), t = TYPES[u.k], w = near(u.x, u.y) * .5; if (t.g === 'cav' || t.g === 'ele') play('gallop', w); else if (t.g === 'hel') play('rotor', w); else if (t.air) play('jet', w * .7); else if (t.hard) play('engine', w); }
  }
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
  addEventListener('pointerdown', init, true); addEventListener('keydown', init, true); document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend().catch(() => { }) : ac.resume().catch(() => { }); });
  return { play, music, battle, get on() { return on; }, get mus() { return ms; }, toggle() { on = on ? 0 : 1; put('taley-ses', on); init(); if (out) out.gain.value = on ? .8 : 0; }, toggleMus() { ms = ms ? 0 : 1; put('taley-mus', ms); init(); if (mu) mu.gain.value = ms ? .5 : 0; }, peak() { if (!an) return -1; const d = new Float32Array(an.fftSize); an.getFloatTimeDomainData(d); return Math.max(...d.map(Math.abs)); }, names: Object.keys(P) };
})();


/* battle.js */
// Taktiki döyüş: sabit addımlı simulyasiya (təsadüfsüz), kompüter komandiri və çəkiliş.
const Battle = (() => {
  const W = 1600, H = 1000, DT = .1, COL = { A: '#d8392b', B: '#2f6fa8' };
  const rng = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const hyp = Math.hypot;
  const PAL = { field: ['#7f9a4e', '#6c8842', '#93ab5e'], steppe: ['#b5a457', '#a19148', '#c6b66c'], desert: ['#d9b36c', '#c79e57', '#e7c886'], snow: ['#dde6ea', '#c6d3da', '#f1f6f8'], mount: ['#8f8d62', '#7a784f', '#a5a279'], jungle: ['#4f8248', '#406f3b', '#66985a'] };

  function terrain(seed, bi) {
    const r = rng(seed * 97 + 13), hills = [], woods = [], town = [], nh = bi === 'mount' ? 7 : bi === 'desert' || bi === 'steppe' ? 3 : 4, nw = { field: 5, steppe: 2, desert: 1, snow: 6, mount: 5, jungle: 10 }[bi];
    for (let i = 0; i < nh; i++) hills.push({ x: 330 + r() * 940, y: 90 + r() * 820, r: 65 + r() * 65 });
    for (let i = 0; i < nw; i++) woods.push({ x: 300 + r() * 1000, y: 70 + r() * 860, r: 50 + r() * 55 });
    let river = null; if (bi !== 'desert' && seed % 3 !== 0) { const x0 = 640 + r() * 260, a = 40 + r() * 60, p = r() * 6, q = [180 + r() * 60, 470 + r() * 80, 770 + r() * 60]; river = { x0, a, p, br: q.map(y => ({ y, x: 0 })) }; for (const b of river.br) b.x = rx(river, b.y); }
    for (let i = 0; i < 9; i++) town.push({ x: 1330 + (i % 3) * 52 + r() * 14, y: 420 + Math.floor(i / 3) * 62 + r() * 16, s: 15 + r() * 8 });
    return { hills, woods, river, town, tw: town.map(h => ({ x: h.x, y: h.y, r: 30 })), bi, seed };
  }
  const rx = (v, y) => v.x0 + Math.sin(y / 170 + v.p) * v.a;

  /* qüvvə -> bloklar. Hər blokun s dəyəri əsgər ekvivalentidir */
  function blocks(f, side, u, id0) {
    const out = [], add = (k, n, eq) => { if (n <= 0) return; const c = clamp(Math.round(eq / u), 1, k === 'inf' ? 8 : 3); for (let i = 0; i < c; i++) { const m = 1 + .08 * (f.mod?.[TYPES[k].cat] || 0); out.push({ k, side, n0: n / c, s0: eq / c, s: eq / c, q: Math.pow(f.q * m, .7) * (k === 'inf' || age(k, f.y) === 1 ? 1 : age(k, f.y) * .8) }); } };
    add('inf', f.men, f.men); const L = Object.entries(f.eq).filter(([k, n]) => n > 0 && TYPES[k].cat !== 'sea').map(([k, n]) => [k, n, n * TYPES[k].price * 10]).sort((a, b) => b[2] - a[2]);
    for (const [k, n, eq] of L.slice(0, 16)) add(k, n, eq);
    // ən çoxu 20 blok: artıqlar eyni növə birləşir
    while (out.length > 20) { const m = out.filter((a, i) => out.some((b, j) => i !== j && b.k === a.k)).sort((a, b) => a.s0 - b.s0)[0]; if (!m) break; const o = out.find(b => b !== m && b.k === m.k); o.n0 += m.n0; o.s0 += m.s0; o.s += m.s; out.splice(out.indexOf(m), 1); }
    out.forEach((b, i) => b.id = id0 + i); return out;
  }
  // toplar qoşunun 15%-dən çoxdursa, mərmi hamısına çatmır
  function ammo(f) { let g = 0, t = f.men; for (const k in f.eq) if (TYPES[k].cat !== 'sea') { const v = f.eq[k] * TYPES[k].price * 10; t += v; if (TYPES[k].cat === 'art' && TYPES[k].r > 280) g += v; } return g > t * .15 ? t * .15 / g : 1; }
  function create({ seed, bi, A, B, tl = 420, duel = 0, fort = 0 }) {
    const tot = f => f.men + Object.entries(f.eq).reduce((s, [k, n]) => s + (TYPES[k].cat === 'sea' ? 0 : n * TYPES[k].price * 10), 0), u = Math.max(tot(A), tot(B)) / 13;
    const b = { t: 0, tl, duel, T: terrain(seed, bi), f: { A, B }, u: [...blocks(A, 'A', u, 1), ...blocks(B, 'B', u, 101)], cap: { A: 0, B: 0 }, win: '', hq: { A: { x: 110, y: 500 }, B: { x: 1420, y: 500 } }, fort, ir: { A: infRange(A.y), B: infRange(B.y) } };
    for (const s of ['A', 'B']) { const L = b.u.filter(x => x.side === s), row = { inf: 0, arm: 0, art: 1, aa: 2, air: 3, uav: 3 }, cnt = [0, 0, 0, 0], tn = [0, 0, 0, 0]; L.forEach(x => tn[row[TYPES[x.k].cat]]++); for (const x of L) { const r = row[TYPES[x.k].cat], i = cnt[r]++, gap = Math.min(92, 860 / tn[r]); x.x = s === 'A' ? 300 - r * 66 : 1215 + r * 66; x.y = 500 + (i - (tn[r] - 1) / 2) * gap; x.a = s === 'A' ? 0 : Math.PI; x.st = null; x.dg = 0; x.tx = null; x.tg = 0; x.fr = 0; x.fm = 'line'; } }
    b.un = u; b.am = { A: ammo(A), B: ammo(B) }; b.s0 = { A: sum(b, 'A'), B: sum(b, 'B') }; return b;
  }
  /* yedək: b.rs = {A|B: {f: qüvvə, man: oyunçu özü göndərir}}. Arxadan dincəlmiş dəstələr kimi girir.
     Dincəlmə üstünlüyü yedək 25% olanda 1,5 dəfədir, pay böyüdükcə azalır (tools/test-res.mjs ilə tarazlanıb) */
  function reinforce(b, s) {
    const r = b.rs?.[s]; if (!r || b.win) return 0; delete b.rs[s]; const F = b.f[s], fr = r.f, w = v => v.men + Object.entries(v.eq).reduce((t, [k, n]) => t + (TYPES[k].cat === 'sea' ? 0 : n * TYPES[k].price * 10), 0), N = blocks(fr, s, Math.max(w(fr) / 10, b.un * .6), s === 'A' ? 41 : 141), fresh = 1 + .5 * Math.min(1, .25 * (w(F) + w(fr)) / Math.max(1, w(fr))), st = b.u.find(u => u.side === s && !u.out && !u.rt)?.st || (s === 'A' ? 'att' : 'def');
    N.forEach((u, i) => { const c = Math.floor(i / 9), n = Math.min(9, N.length - c * 9); Object.assign(u, { q: u.q * fresh, x: s === 'A' ? 60 + c * 50 : 1540 - c * 50, y: 500 + (i % 9 - (n - 1) / 2) * 92, a: s === 'A' ? 0 : Math.PI, st, dg: 0, tx: null, tg: 0, fr: 0, fm: 'line' }); b.u.push(u); });
    const eq = { ...F.eq }; for (const k in fr.eq) eq[k] = (eq[k] || 0) + fr.eq[k]; b.f[s] = { ...F, men: F.men + fr.men, eq }; b.am[s] = ammo(b.f[s]); b.s0[s] += N.reduce((t, u) => t + u.s * u.q, 0); (b.ru ??= {})[s] = 1; return N.length;
  }
  const sum = (b, s) => b.u.reduce((t, u) => t + (u.side === s && !u.out ? u.s * u.q : 0), 0);
  const inC = (L, x, y) => L.some(c => hyp(c.x - x, c.y - y) < c.r);
  const ty = u => TYPES[u.k];
  const range = (b, u) => (u.k === 'inf' ? b.ir[u.side] : ty(u).r) + (!ty(u).air && inC(b.T.hills, u.x, u.y) && ty(u).r > 60 ? 30 : 0);
  const cls = t => ty(t).air ? 'da' : ty(t).hard ? 'dh' : 'ds';
  const canHit = (u, t) => u.k === 'inf' && ty(t).air ? TYPES.inf.da > 0 : ty(u)[cls(t)] > 0;

  /* artilleriya: yaylım atəşi. Mənzildəki bütün toplar bir nöqtəni vurur, 1,3 saniyəyə düşür */
  const gun = u => ty(u).cat === 'art' && ty(u).r > 280, SVR = 95, SVCD = 28;
  const guns = (b, s, x, y) => b.u.filter(u => u.side === s && !u.out && !u.rt && gun(u) && (x === undefined || hyp(u.x - x, u.y - y) < range(b, u) * 1.1));
  const svWait = (b, s) => Math.max(0, (b.sr?.[s] ?? 5) - b.t);
  function salvo(b, s, x, y) { if (svWait(b, s) > 0) return 0; const L = guns(b, s, x, y); if (!L.length) return 0; let d = 0; for (const u of L) d += u.s * ty(u).ds * u.q * b.am[s]; (b.sr ??= {})[s] = b.t + SVCD; (b.sv ??= []).push({ x, y, s, d, t: b.t + 1.3, g: L.map(u => [u.x, u.y]) }); return L.length; }
  function autoSalvo(b, s) { // ən sıx düşmən yığını
    if ((b.sr?.[s] ?? 5) + (b.man === s ? 14 : 0) > b.t || !guns(b, s).length) return; const E = b.u.filter(u => u.side !== s && !u.out && !u.rt && !ty(u).air); let best = null, m = 0;
    for (const e of E) { if (!guns(b, s, e.x, e.y).length) continue; let v = 0; for (const o of E) if (hyp(o.x - e.x, o.y - e.y) < SVR) v += Math.min(o.s, o.s0 * .5); if (v > m) { m = v; best = e; } } if (best) salvo(b, s, best.x, best.y);
  }
  const dealt = (b, u, h) => { const d = (b.dm ??= { A: { art: 0, all: 0 }, B: { art: 0, all: 0 } })[u.side ?? u.s]; d.all += h; if (!u.side || gun(u)) d.art += h; };
  function land(b) { // yaylım mərmilərinin düşməsi
    for (const v of b.sv) if (!v.z && b.t >= v.t) { v.z = 1; const H = b.u.filter(u => u.side !== v.s && !u.out && !ty(u).air && hyp(u.x - v.x, u.y - v.y) < SVR); for (const u of H) { const tr = b.tr?.some(q => q.s === u.side && hyp(q.x - u.x, q.y - u.y) < 60), h = Math.min(u.s0 * .3, v.d * 5.5 / 34 * (1 - .5 * hyp(u.x - v.x, u.y - v.y) / SVR) / Math.sqrt(H.length) / (ty(u).h * u.q) * (tr ? .6 : 1) * (b.fort && u.side === 'B' ? 1 - b.fort * .7 : 1)); (u.hit ??= []).push(h); dealt(b, { s: v.s }, h); } }
    b.sv = b.sv.filter(v => b.t < v.t + 1.6);
  }
  function step(b) {
    if (b.win) return; const k0 = Math.floor(b.t / 1.2); b.t += DT; if (b.t < .2 || Math.floor(b.t / 1.2) !== k0) for (const s of ['A', 'B']) for (const st of ['att', 'fl', 'def']) if (b.u.some(u => u.side === s && u.st === st && !u.out)) think(b, s, st !== 'def', st);
    if (Math.floor(b.t / 1.2) !== k0) { autoSalvo(b, 'A'); autoSalvo(b, 'B'); } if (b.sv?.length) land(b);
    const by = new Map(b.u.map(u => [u.id, u])), live = b.u.filter(u => !u.out);
    for (const u of live) {
      const t0 = ty(u); u.fr = 0;
      if (u.rs && !u.st && u.tx === null && !u.tg && !u.cr) { u.st = u.rs; u.rs = null; } // əl ilə verilən əmr bitdi: ümumi əmrə qayıt
      if (u.rt) { u.x += (u.side === 'A' ? -1 : 1) * t0.v * .9 * DT; if (u.x < 15 || u.x > W - 15) u.out = 2; continue; }
      let tg = by.get(u.tg); if (tg && (tg.out || tg.rt || !canHit(u, tg))) { tg = null; u.tg = 0; }
      const R = range(b, u); let aim = tg, d = tg ? hyp(tg.x - u.x, tg.y - u.y) : 1e9;
      if (!aim || d > R) { let bd = R; for (const e of live) if (e.side !== u.side && !e.rt && canHit(u, e)) { const q = hyp(e.x - u.x, e.y - u.y) * (u.at === e.id ? .75 : 1) / (.4 + t0[cls(e)]) * 1.4; const dd = hyp(e.x - u.x, e.y - u.y); if (dd < R && q < bd) { bd = q; aim = e; } } if (aim && aim !== tg) d = hyp(aim.x - u.x, aim.y - u.y); }
      // hərəkət
      let gx = null, gy; if (tg && hyp(tg.x - u.x, tg.y - u.y) > R * .88) { gx = tg.x; gy = tg.y; } else if (u.tx !== null) { gx = u.tx; gy = u.ty; }
      let moving = 0;
      if (gx !== null) {
        const v = b.T.river; if (v && !t0.air) { const sd = Math.sign(u.x - rx(v, u.y)) || 1, gd = Math.sign(gx - rx(v, gy)) || 1; if (sd !== gd || u.cr) { const br = v.br.slice().sort((p, q) => Math.abs(p.y - u.y) + Math.abs(p.y - gy) * .6 - Math.abs(q.y - u.y) - Math.abs(q.y - gy) * .6)[0]; if (!u.cr && sd !== gd) { if (hyp(u.x - (br.x + sd * 34), u.y - br.y) < 16) u.cr = [br.x + gd * 40, br.y]; else { gx = br.x + sd * 34; gy = br.y; } } if (u.cr) { [gx, gy] = u.cr; if (hyp(u.x - gx, u.y - gy) < 8) u.cr = null; } } }
        const dx = gx - u.x, dy = gy - u.y, l = hyp(dx, dy); let sp = t0.v * (u.fm === 'wedge' ? 1.2 : u.fm === 'sq' ? .6 : 1);
        if (!t0.air) { if (inC(b.T.woods, u.x, u.y)) sp *= t0.cat === 'arm' ? .45 : .7; if (inC(b.T.hills, u.x, u.y)) sp *= .8; if (b.T.bi === 'snow') sp *= .88; if (aim && d < R && !tg && t0.cat !== 'arm') sp *= .55; }
        if (l < 5) { if (u.tx !== null && !tg && !u.cr) u.tx = null; } else { moving = 1; const m = Math.min(l, sp * DT); u.x += dx / l * m; u.y += dy / l * m; if (!aim || d > R) u.a = Math.atan2(dy, dx); }
      }
      u.mv = moving; u.dg = moving ? 0 : Math.min(1, u.dg + DT / 7);
      u.x = clamp(u.x, 20, W - 20); u.y = clamp(u.y, 25, H - 25);
      // atəş
      if (aim && d <= R) {
        const an = Math.atan2(aim.y - u.y, aim.x - u.x); u.a = an; u.fr = aim.id; const c = cls(aim), ta = ty(aim);
        let m = t0[c] * u.q; if (u.k === 'inf' && c === 'dh' && b.f[u.side].y < 1915) m *= 1.4;
        if (!t0.air && !ta.air) { const uh = inC(b.T.hills, u.x, u.y), th = inC(b.T.hills, aim.x, aim.y); if (uh && !th) m *= 1.2; if (th && !uh) m *= .85; }
        if (!ta.air && (inC(b.T.woods, aim.x, aim.y) || inC(b.T.tw, aim.x, aim.y))) m *= ta.hard ? .85 : .65;
        const tr = b.tr && !ta.air && b.tr.some(q => q.s === aim.side && hyp(q.x - aim.x, q.y - aim.y) < 60); if (tr) m *= .45; else if (!ta.air && aim.dg >= 1) m *= .76; if (aim.fm === 'sq') m *= .82; if (aim.fm === 'wedge') m *= 1.12; if (u.fm === 'line') m *= 1.08; if (u.fm === 'sq') m *= .85;
        const df = Math.abs(Math.atan2(Math.sin(an + Math.PI - aim.a), Math.cos(an + Math.PI - aim.a))); if (!ta.air && !tr && df > 1.75) { m *= aim.fm === 'sq' ? 1.1 : 1.55; aim.fl = b.t; }
        if (moving && t0.cat === 'art') m *= .35; if (gun(u)) m *= b.am[u.side] * (d < 60 ? .5 : 1); if (b.fort && aim.side === 'B') m *= 1 - b.fort;
        const n0 = u.s / u.s0; const h = u.s * (.5 + .5 * n0) / Math.max(n0, .01) * n0 * m * DT / 34 / (ta.h * aim.q); (aim.hit ??= []).push(h); aim.at = u.id; dealt(b, u, Math.min(h, aim.s));
        if (gun(u) && !ta.air) for (const e of live) if (e !== aim && e.side === aim.side && !ty(e).air && hyp(e.x - aim.x, e.y - aim.y) < 58) { (e.hit ??= []).push(h * .1 * ta.h / ty(e).h); dealt(b, u, h * .1); } // qəlpə
      }
    }
    for (const u of live) if (u.hit) { for (const h of u.hit) u.s -= h; u.hit = null; if (u.s <= u.s0 * .03) { u.s = 0; u.out = 1; } else if (u.s < u.s0 * .33 && !u.rt) { u.rt = 1; u.tg = 0; } }
    for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) { const a = live[i], c = live[j]; if (!ty(a).air !== !ty(c).air || a.out || c.out) continue; const dx = c.x - a.x, dy = c.y - a.y, l = hyp(dx, dy) || .1, mn = a.side === c.side ? 40 : 20; if (l < mn) { const k = (mn - l) / l * .12; a.x -= dx * k; a.y -= dy * k; c.x += dx * k; c.y += dy * k; } }
    // qərargahın tutulması
    const gr = s => b.u.filter(u => u.side === s && !u.out && !u.rt && !ty(u).air);
    for (const s of b.duel ? ['A', 'B'] : ['A']) { const h = b.hq[s === 'A' ? 'B' : 'A'], nr = (o, r) => gr(o).some(u => hyp(u.x - h.x, u.y - h.y) < r); b.cap[s] = nr(s, 80) && !nr(s === 'A' ? 'B' : 'A', 120) ? b.cap[s] + DT : Math.max(0, b.cap[s] - DT * 2); if (b.cap[s] >= 12) b.win = s; }
    if (b.rs) for (const s in b.rs) if (!gr(s).length || (!b.rs[s].man && (sum(b, s) < b.s0[s] * .92 || b.t > b.tl * .08))) reinforce(b, s);
    const a = gr('A').length, c = gr('B').length; if (!b.win) { if (!c) b.win = 'A'; else if (!a) b.win = 'B'; else if (b.t >= b.tl) b.win = b.duel ? (sum(b, 'A') >= sum(b, 'B') ? 'A' : 'B') : 'B'; }
  }

  /* kompüter komandiri: attack — hücum edir, yoxsa mövqe tutur və zəif yerə əks-hücum edir */
  function think(b, s, attack, st) {
    const me = b.u.filter(u => u.side === s && !u.out && !u.rt && (st ? u.st === st : !u.st)), en = b.u.filter(u => u.side !== s && !u.out && !u.rt); if (!en.length || !me.length) return;
    const h = b.hq[s === 'A' ? 'B' : 'A'], home = b.hq[s], dir = s === 'A' ? 1 : -1, str = sum(b, s), es = sum(b, s === 'A' ? 'B' : 'A'), near = (u, L) => L.reduce((m, e) => { const d = hyp(e.x - u.x, e.y - u.y); return !m || d < m[1] ? [e, d] : m; }, null);
    const go = attack || (!st && str > es * 1.35 && b.t > 25); let i = 0; const inf = me.filter(u => u.k === 'inf');
    for (const u of me) {
      const t = ty(u), hit = en.filter(e => canHit(u, e)), n = near(u, hit); i++; if (!n) { if (t.air) { u.tg = 0; } continue; }
      if (t.air) { const pr = hit.slice().sort((p, q) => (t[cls(q)] / (.4 + hyp(q.x - u.x, q.y - u.y) / 700)) - (t[cls(p)] / (.4 + hyp(p.x - u.x, p.y - u.y) / 700)))[0]; u.tg = pr.id; continue; }
      if (t.cat === 'art' || t.cat === 'aa') { if (n[1] > range(b, u) * .95) { if (go) { u.tx = u.x + dir * clamp(n[1] - range(b, u) * .85, 20, 160); u.ty = u.y + (n[0].y - u.y) * .2; } } else if (n[1] < 70) { u.tx = u.x - dir * 90; u.ty = u.y; } else u.tx = null; continue; }
      if (go) { if (st === 'fl' && t.cat === 'arm' && (s === 'A' ? u.x < 1080 : u.x > 420) && n[1] > 90) { u.tg = 0; u.tx = u.x + dir * 80; u.ty = u.y < 500 ? 110 : 890; continue; }
        if (!st && t.cat === 'arm' && b.t < 38 && attack) { u.tg = 0; u.tx = u.x + dir * 40; u.ty = i % 2 ? 130 : 870; continue; } if (n[1] < 330) { u.tg = n[0].id; u.fm = 'wedge'; } else { u.tg = 0; u.tx = h.x - dir * 30; u.ty = clamp(h.y + (u.y - 500) * .5, 60, 940); } }
      else { if (t.cat === 'arm' && n[1] < 380 && n[0].s < u.s * 1.4) u.tg = n[0].id; else if (n[1] < range(b, u) * 1.25) u.tg = 0; else if (!st && hyp(u.x - home.x, u.y - home.y) > 420) { u.tx = home.x - 90 * -dir; u.ty = clamp(u.y, 200, 800); u.tg = 0; } }
    }
    if (b.duel && inf.length > 2 && go) { const g = inf[0]; g.tg = 0; g.tx = home.x + dir * 60; g.ty = home.y; }
  }
  function cmd(b, ids, o) { // o: {x,y} | {tg} | {stop} | {fm} | {back}
    const L = b.u.filter(u => ids.has(u.id) && !u.out && !u.rt); if (!L.length) return;
    if (!o.fm) for (const u of L) { u.rs = o.st || o.stop ? null : o.back ? 'def' : u.st || u.rs; u.st = o.st || null; }
    if (o.st) for (const u of L) { u.tg = 0; u.tx = null; u.cr = null; if (o.st === 'def') u.fm = 'line'; }
    else if (o.tg) for (const u of L) { u.tg = o.tg; u.tx = null; u.cr = null; }
    else if (o.stop) for (const u of L) { u.tg = 0; u.tx = null; u.cr = null; }
    else if (o.fm) for (const u of L) u.fm = o.fm;
    else if (o.back) for (const u of L) { u.tg = 0; u.tx = u.x + (u.side === 'A' ? -170 : 170); u.ty = u.y; }
    else { const cx = L.reduce((s, u) => s + u.x, 0) / L.length, cy = L.reduce((s, u) => s + u.y, 0) / L.length, big = Math.max(...L.map(u => hyp(u.x - cx, u.y - cy))), k = big > 260 ? 260 / big : 1; for (const u of L) { u.tg = 0; u.cr = null; u.tx = clamp(o.x + (u.x - cx) * k, 20, W - 20); u.ty = clamp(o.y + (u.y - cy) * k, 25, H - 25); } }
  }
  function losses(b, s) { const o = { men: 0, eq: {} }; for (const u of b.u) if (u.side === s) { const l = u.n0 * (1 - u.s / u.s0); if (u.k === 'inf') o.men += l; else { o.eq[u.k] = (o.eq[u.k] || 0) + l; o.men += l * TYPES[u.k].price * 1.2 * (TYPES[u.k].air ? 0 : 1); } } o.men = Math.min(Math.round(o.men), b.f[s].men); return o; }
  function auto(b) { let n = 0; while (!b.win && n++ < 6000) { if (n % 15 === 1) { think(b, 'A', 1); think(b, 'B', b.duel); } step(b); } return b; }
  // şəbəkə: yığcam vəziyyət
  const snap = b => ({ t: +b.t.toFixed(1), c: [+b.cap.A.toFixed(1), +b.cap.B.toFixed(1)], w: b.win, u: b.u.map(u => [u.id, Math.round(u.x), Math.round(u.y), Math.round(u.s / u.s0 * 200), (u.out || 0) + (u.rt ? 4 : 0) + (u.mv ? 8 : 0) + (u.dg >= 1 ? 16 : 0), u.fr || 0, Math.round(u.a * 20)]) });
  const unsnap = (b, s) => { if (!s || !Array.isArray(s.u)) return; b.t = +s.t || 0; b.cap = { A: +s.c?.[0] || 0, B: +s.c?.[1] || 0 }; b.win = s.w === 'A' || s.w === 'B' ? s.w : ''; const m = new Map(b.u.map(u => [u.id, u])); for (const a of s.u) { const u = m.get(a[0]); if (!u) continue; u.nx = +a[1] || 0; u.ny = +a[2] || 0; u.s = u.s0 * clamp(+a[3] || 0, 0, 200) / 200; u.out = a[4] & 3; u.rt = a[4] & 4; u.mv = a[4] & 8; u.dg = a[4] & 16 ? 1 : 0; u.fr = a[5]; u.a = a[6] / 20; } };

  /* ---------- çəkiliş ---------- */
  function ground(T) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), r = rng(T.seed + 5), [b0, b1, b2] = PAL[T.bi], snow = T.bi === 'snow';
    c.fillStyle = b0; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { c.fillStyle = i % 2 ? b1 : b2; c.globalAlpha = .22; c.beginPath(); c.ellipse(r() * W, r() * H, 30 + r() * 90, 14 + r() * 40, r() * 3, 0, 7); c.fill(); }
    c.globalAlpha = 1; for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * H; c.strokeStyle = i % 3 ? b1 : b2; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y - 5 - r() * 5); c.moveTo(x + 3, y); c.lineTo(x + 7, y - 5); c.stroke(); }
    // yol
    c.strokeStyle = snow ? '#b9ab98' : '#b79a68'; c.lineWidth = 20; c.lineCap = 'round'; const road = () => { c.beginPath(); c.moveTo(0, 520); const m = T.river ? T.river.br[1] : { x: 760, y: 500 }; c.bezierCurveTo(250, 470, m.x - 200, m.y + 20, m.x, m.y); c.bezierCurveTo(m.x + 200, m.y - 20, 1150, 530, 1600, 500); c.stroke(); }; road(); c.strokeStyle = '#0001'; c.lineWidth = 6; road();
    for (const h of T.hills) { c.fillStyle = '#0002'; c.beginPath(); c.ellipse(h.x + 12, h.y + 16, h.r, h.r * .8, 0, 0, 7); c.fill(); for (let k = 0; k < 4; k++) { const f = 1 - k * .22; c.fillStyle = k % 2 ? b2 : b0; c.beginPath(); c.ellipse(h.x - k * 4, h.y - k * 7, h.r * f, h.r * .8 * f, 0, 0, 7); c.fill(); c.strokeStyle = '#0002'; c.lineWidth = 2; c.stroke(); } if (T.bi === 'mount' || snow) { c.fillStyle = snow ? '#8d969c' : '#77735f'; for (let k = 0; k < 5; k++) { const x = h.x + (r() - .5) * h.r, y = h.y - 14 + (r() - .5) * h.r * .7, s = 9 + r() * 14; c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x - s * .2, y - s); c.lineTo(x + s, y + s * .6); c.fill(); c.fillStyle = '#ffffff40'; c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x - s * .2, y - s); c.lineTo(x, y + s * .6); c.fill(); c.fillStyle = snow ? '#8d969c' : '#77735f'; } } }
    if (T.river) { const v = T.river, line = () => { c.beginPath(); for (let y = -10; y <= H + 10; y += 14) c.lineTo(rx(v, y), y); c.stroke(); }; c.lineCap = 'butt'; c.strokeStyle = snow ? '#a9b8c0' : '#8c8455'; c.lineWidth = 46; line(); c.strokeStyle = snow ? '#7fb0c8' : '#3f86a3'; c.lineWidth = 34; line(); c.strokeStyle = '#ffffff30'; c.lineWidth = 5; line(); for (const b of v.br) { c.fillStyle = '#0003'; c.fillRect(b.x - 32, b.y - 9, 64, 26); c.fillStyle = '#9a7447'; c.fillRect(b.x - 32, b.y - 13, 64, 26); c.fillStyle = '#6f5030'; for (let k = -30; k < 32; k += 8) c.fillRect(b.x + k, b.y - 13, 2, 26); c.fillRect(b.x - 34, b.y - 16, 68, 4); c.fillRect(b.x - 34, b.y + 12, 68, 4); } }
    const pr = []; for (const w of T.woods) { const n = Math.round(w.r * w.r / 210); for (let k = 0; k < n; k++) { const a = r() * 6.283, d = Math.sqrt(r()) * w.r; pr.push([w.x + Math.cos(a) * d, w.y + Math.sin(a) * d * .85, 9 + r() * 7, 0]); } }
    for (const h of T.town) pr.push([h.x, h.y, h.s, 1]); pr.sort((a, b) => a[1] - b[1]);
    for (const [x, y, s, k] of pr) if (k) { c.fillStyle = '#0003'; c.fillRect(x - s + 5, y - s * .3 + 5, s * 2.1, s * 1.3); c.fillStyle = '#e6d6b4'; c.fillRect(x - s, y - s * .4, s * 2, s * 1.2); c.fillStyle = '#c9b48b'; c.fillRect(x + s * .3, y - s * .4, s * .7, s * 1.2); c.fillStyle = snow ? '#e8eef1' : '#a2492f'; c.beginPath(); c.moveTo(x - s * 1.2, y - s * .3); c.lineTo(x - s * .5, y - s * 1.1); c.lineTo(x + s * .7, y - s * 1.1); c.lineTo(x + s * 1.2, y - s * .3); c.fill(); c.fillStyle = '#4b3a28'; c.fillRect(x - s * .6, y + s * .1, s * .35, s * .7); c.fillRect(x + s * .1, y, s * .3, s * .3); }
      else { c.fillStyle = '#0003'; c.beginPath(); c.ellipse(x + 5, y + 4, s * .9, s * .4, 0, 0, 7); c.fill(); if (T.bi === 'jungle' || T.bi === 'desert') { c.strokeStyle = '#7b5b35'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 3); c.quadraticCurveTo(x + 3, y - s, x, y - s * 1.6); c.stroke(); c.fillStyle = '#3d7a38'; for (let q = 0; q < 6; q++) { c.beginPath(); c.ellipse(x + Math.cos(q * 1.05) * s * .6, y - s * 1.6 + Math.sin(q * 1.05) * s * .35, s * .7, s * .2, q * 1.05, 0, 7); c.fill(); } } else { c.fillStyle = '#5a4128'; c.fillRect(x - 1.5, y - 3, 3, 8); const g = snow ? ['#3f6457', '#e9f1f3'] : ['#3d6b35', '#5b8c45']; c.fillStyle = g[0]; c.beginPath(); c.moveTo(x - s * .8, y); c.lineTo(x, y - s * 2); c.lineTo(x + s * .8, y); c.fill(); c.fillStyle = g[1]; c.beginPath(); c.moveTo(x - s * .45, y - s * .8); c.lineTo(x, y - s * 2); c.lineTo(x + s * .15, y - s * .8); c.fill(); } }
    return cv;
  }
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  /* əsgər: dövrə görə geyim. p: 0 dayanır, 1-2 yeriyir, 3 vurur. Ayaqlar y=13, baş y=-8 */
  const mix = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  function human(c, col, o) {
    const y = o.y, p = o.p || 0, E = y < 500 ? 0 : y < 1500 ? 1 : y < 1800 ? 2 : y < 1914 ? 3 : y < 1960 ? 4 : 5, red = col === '#d8392b', dk = mix(col, -.38), lt = mix(col, .28), w = o.w || (E < 2 ? 'spear' : 'gun'), skin = '#e8b48a';
    const pants = ['#8b5f3c', '#6b5a48', '#e8dcc0', '#ece6d6', '#6d6a4a', '#5d6147'][E], boot = E === 0 ? '#7a4d29' : '#2e2620', st = p === 1 ? 3.4 : p === 2 ? -3.4 : 1.4;
    if (E >= 4 && !o.ride) { c.fillStyle = E === 4 ? '#5b5636' : '#474c39'; rr(c, -8, -2.5, 5, 8, 1.6); } // çanta
    c.lineCap = 'round'; if (o.ride) { c.strokeStyle = pants; c.lineWidth = 3.6; c.beginPath(); c.moveTo(0, 5); c.lineTo(3, 9); c.lineTo(1.5, 13); c.stroke(); c.strokeStyle = boot; c.lineWidth = 3.4; c.beginPath(); c.moveTo(1.6, 12); c.lineTo(3.6, 13); c.stroke(); }
    else for (const k of [-1, 1]) { const x = k * 1.7, f = x + k * st * .75, up = p && k * st > 0 ? 1.2 : 0; c.strokeStyle = k < 0 ? mix(pants, -.2) : pants; c.lineWidth = 3.7; c.beginPath(); c.moveTo(x, 5); c.lineTo(f, 11 - up); c.stroke(); c.fillStyle = boot; rr(c, f - 2.1, 10.2 - up, 5, 3, 1.3); }
    // gövdə
    c.fillStyle = E === 2 ? col : col; if (E === 0) { rr(c, -4.6, -3.5, 9.2, 8, 2.4); c.fillStyle = '#c8963e'; rr(c, -4.2, -3.2, 8.6, 5.6, 2); c.fillStyle = '#e9c26a'; c.fillRect(-.5, -2.8, 3.6, 1.5); c.fillStyle = dk; for (let i = -2; i < 3; i++) c.fillRect(i * 1.9 - .8, 4, 1.5, 3.6); }
    else if (E === 1) { rr(c, -4.8, -3.5, 9.6, 11, 2.2); c.fillStyle = '#9aa1a6'; rr(c, -4.8, -3.5, 9.6, 3.4, 1.6); c.fillStyle = dk; c.fillRect(-4.8, 3, 9.6, 1.5); c.fillStyle = lt; c.fillRect(-1, -.2, 2, 3.2); }
    else if (E === 2) { c.beginPath(); c.moveTo(-4.4, -3.6); c.lineTo(4.4, -3.6); c.lineTo(6, 8.6); c.lineTo(-6, 8.6); c.fill(); c.fillStyle = dk; c.fillRect(-.6, -3.4, 1.3, 11.8); c.fillStyle = '#f0d58a'; c.fillRect(-4.9, 2, 9.8, 2.2); c.fillStyle = lt; for (const q of [-1.6, .4]) c.fillRect(1.4, q, 2, .8); }
    else if (E === 3) { rr(c, -4.6, -3.5, 9.2, 9, 1.8); c.strokeStyle = '#f7f2e4'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-3.6, -3); c.lineTo(3.6, 4.6); c.moveTo(3.6, -3); c.lineTo(-3.6, 4.6); c.stroke(); c.fillStyle = '#e4b84a'; c.fillRect(-5.4, -3.8, 2.8, 1.6); c.fillRect(2.6, -3.8, 2.8, 1.6); }
    else { rr(c, -4.8, -3.6, 9.6, 9.4, 2); c.fillStyle = E === 4 ? '#5a4a2c' : '#3e4436'; if (E === 4) { c.fillRect(-4.8, 3, 9.6, 1.6); c.fillRect(1, -3.4, 1.5, 6.4); } else { rr(c, -3.8, -3, 8, 7, 1.4); c.fillStyle = '#596150'; for (const x of [-3, -.2, 2.4]) c.fillRect(x, 1, 2, 2.4); c.fillStyle = lt; c.fillRect(-4.8, -2, 1.4, 2.6); } }
    // baş
    c.fillStyle = skin; c.beginPath(); c.arc(.6, -8, 4.6, 0, 7); c.fill(); c.fillStyle = '#d99a72'; c.beginPath(); c.arc(-1.4, -7.4, 1, 0, 7); c.fill(); c.fillStyle = '#2a1d15'; c.beginPath(); c.arc(2.1, -8, .75, 0, 7); c.arc(4.1, -8, .7, 0, 7); c.fill();
    if (E === 1 || E === 2) { c.fillStyle = E === 2 ? '#3b2618' : '#5a3a22'; c.beginPath(); c.moveTo(.6, -6.2); c.lineTo(5, -6.4); c.lineTo(3.6, -3.4); c.fill(); }
    if (E === 0) { c.fillStyle = '#c8963e'; c.beginPath(); c.arc(.4, -8.8, 5.2, Math.PI * .95, Math.PI * 2.02); c.fill(); c.fillRect(-4.6, -9.4, 2.6, 4.6); c.fillStyle = col; c.beginPath(); c.ellipse(-.6, -14.6, 5.4, 2, -.2, 0, 7); c.fill(); }
    else if (E === 1) { c.fillStyle = '#b4bcc1'; c.beginPath(); c.moveTo(-4.8, -8.6); c.quadraticCurveTo(-4, -13, .6, -17); c.quadraticCurveTo(5, -13, 5.8, -8.6); c.fill(); c.fillStyle = '#7e868b'; c.fillRect(-4.8, -9.6, 10.6, 1.5); c.fillStyle = '#e3e8ea'; c.fillRect(1.6, -14, 1.2, 4); c.fillStyle = '#8c949a'; c.fillRect(-4.8, -8.4, 2.4, 5); }
    else if (E === 2) { if (red) { c.fillStyle = '#f4ead2'; c.beginPath(); c.ellipse(.4, -11.2, 6, 3.4, -.08, 0, 7); c.fill(); c.strokeStyle = '#d8c8a2'; c.lineWidth = .8; c.beginPath(); c.moveTo(-4.8, -11.6); c.quadraticCurveTo(0, -9.4, 5.6, -11.8); c.stroke(); c.fillStyle = col; rr(c, -.8, -19.5, 2.8, 7, 1.3); } else { c.fillStyle = '#f1ece0'; c.beginPath(); c.moveTo(-4.4, -9.6); c.lineTo(-3.4, -18.6); c.quadraticCurveTo(-7, -19, -7.4, -9); c.lineTo(-4.4, -7); c.lineTo(5.4, -9.6); c.lineTo(3.8, -18.4); c.lineTo(-3.6, -18.8); c.lineTo(-4.4, -9.6); c.fill(); c.fillStyle = '#d8a93c'; c.fillRect(-4.6, -11.2, 10, 2); } }
    else if (E === 3) { c.fillStyle = '#23232b'; c.beginPath(); c.moveTo(-4.2, -9.4); c.lineTo(-4.8, -17); c.lineTo(5.8, -17); c.lineTo(5.2, -9.4); c.fill(); c.fillStyle = '#0f0f14'; c.fillRect(1, -10, 6, 1.4); c.fillStyle = '#e4b84a'; c.beginPath(); c.arc(1.6, -13.2, 1.5, 0, 7); c.fill(); c.fillStyle = col; rr(c, -.6, -21, 2.6, 4.6, 1.2); }
    else { c.fillStyle = E === 4 ? (red ? '#5f6440' : '#59646b') : '#565d47'; c.beginPath(); c.arc(.5, -9, 5.5, Math.PI, 0); c.fill(); rr(c, -5.6, -9.8, E === 4 ? 13 : 12, 2, 1); if (E === 5) { rr(c, -5, -9.6, 3.2, 4.4, 1); c.fillStyle = '#23292c'; rr(c, .6, -12.4, 5, 2.4, 1); c.fillStyle = '#6fb0c4'; c.fillRect(1.6, -11.9, 3, 1.1); } c.fillStyle = col; c.fillRect(-5, -11.2, E === 5 ? 5 : 11, 1.5); }
    // əl və silah
    const arm = (x, yy) => { c.strokeStyle = dk; c.lineWidth = 3; c.beginPath(); c.moveTo(-1.5, -1.4); c.lineTo(x * .55, yy * .5 + 1.4); c.lineTo(x, yy); c.stroke(); c.fillStyle = skin; c.beginPath(); c.arc(x, yy, 1.6, 0, 7); c.fill(); };
    if (w === 'spear' || w === 'lance') { const L = w === 'lance'; c.save(); c.translate(5, 2); c.rotate(p === 3 || L ? 1.25 : .12); c.strokeStyle = '#8a6236'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 11); c.lineTo(0, -19); c.stroke(); c.fillStyle = '#dfe5e8'; c.beginPath(); c.moveTo(-1.9, -18.5); c.lineTo(0, -24); c.lineTo(1.9, -18.5); c.fill(); if (L) { c.fillStyle = col; c.beginPath(); c.moveTo(0, -17); c.lineTo(6, -15); c.lineTo(0, -12.6); c.fill(); } c.restore(); arm(5, 2); if (!L) { c.fillStyle = dk; c.beginPath(); c.ellipse(-3.4, 2.4, 4.8, E ? 6 : 5.4, 0, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.ellipse(-3.4, 2.4, 3.8, E ? 5 : 4.4, 0, 0, 7); c.fill(); c.fillStyle = '#ecd07c'; c.beginPath(); c.arc(-3.4, 2.4, 1.5, 0, 7); c.fill(); } }
    else if (w === 'bow') { c.fillStyle = '#7a4d29'; c.save(); c.rotate(.35); rr(c, -7.4, -5, 3.4, 9, 1); c.fillStyle = '#efe5cc'; c.fillRect(-7, -8, 1, 3.4); c.fillRect(-5.4, -8, 1, 3.4); c.restore(); c.strokeStyle = '#7b4a22'; c.lineWidth = 1.9; c.beginPath(); c.arc(3.6, 0, 9, -1.25, 1.25); c.stroke(); c.strokeStyle = '#f3ead6'; c.lineWidth = .7; c.beginPath(); c.moveTo(6.4, -8.5); c.lineTo(p === 3 ? 0 : 6.4, 0); c.lineTo(6.4, 8.5); c.stroke(); if (p === 3) { c.strokeStyle = '#e9d9b0'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 0); c.lineTo(16, 0); c.stroke(); } arm(p === 3 ? 1 : 5, 0); arm(11.6, 0); }
    else if (w === 'saber') { c.save(); c.translate(7, p === 3 ? 0 : -1); c.rotate(p === 3 ? 1.5 : .45); c.strokeStyle = '#e6ebee'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(3.6, -7, .6, -15); c.stroke(); c.fillStyle = '#d8a93c'; c.fillRect(-2, -1, 4, 1.6); c.restore(); arm(7, p === 3 ? 0 : -1); }
    else if (w === 'gun') { const f = p === 3, md = E >= 4; c.save(); c.translate(3, f ? -1.6 : 1.6); c.rotate(f ? 0 : p ? -.55 : -.3); c.fillStyle = '#7a4c26'; if (E === 5) c.fillStyle = '#2b2f31'; rr(c, -6, -.6, E === 5 ? 9 : 14, 2.8, 1); c.fillStyle = '#3a3f43'; c.fillRect(2, -1, md ? 13 : 17, 1.5); if (E === 5) { c.fillRect(1.2, 1.4, 2, 4.4); c.fillRect(-1, -2.6, 4.4, 1.4); } if (E === 2 || E === 3) { c.fillStyle = '#dfe5e8'; c.fillRect(19, -.9, 5, 1); } c.restore(); arm(f ? 1 : 1.4, f ? .4 : 2.8); arm(f ? 9 : 8.6, f ? -.4 : p ? -1.4 : .4); }
    else { arm(6, 1); }
  }
  function horse(c, col, o) {
    const p = o.p || 0, b = '#7c4f2b', d = '#553318'; c.lineCap = 'round'; const legs = p === 1 ? [[-8, -13], [-5, -2], [6, 13], [8, 9]] : p === 2 ? [[-8, -5], [-5, -9], [6, 4], [8, 12]] : [[-8, -9], [-5, -6], [6, 6], [8, 9]]; legs.forEach(([a, e], i) => { c.strokeStyle = i % 2 ? b : d; c.lineWidth = 3; c.beginPath(); c.moveTo(a, 6); c.lineTo((a + e) / 2 + 1, 10); c.lineTo(e, 14); c.stroke(); c.fillStyle = '#231710'; c.fillRect(e - 1.4, 13.4, 3.6, 2); });
    c.strokeStyle = '#2f1d10'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(-11, 1); c.quadraticCurveTo(-17, 2, p ? -18 : -15, p ? 5 : 9); c.stroke(); c.fillStyle = b; c.beginPath(); c.ellipse(-1, 3.4, 11.8, 5.8, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(5, 3); c.lineTo(11, -10); c.quadraticCurveTo(14, -13.5, 17, -10); c.lineTo(21.5, -5.4); c.quadraticCurveTo(21, -2.6, 18, -3.4); c.lineTo(14.4, -4.4); c.lineTo(11, 6); c.fill(); c.beginPath(); c.moveTo(12.4, -11); c.lineTo(13, -15.5); c.lineTo(15.4, -11.6); c.fill();
    c.strokeStyle = '#2f1d10'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(12, -12); c.quadraticCurveTo(6.5, -7, 5, 0); c.stroke(); c.fillStyle = '#1b120b'; c.beginPath(); c.arc(16.2, -8.4, .9, 0, 7); c.fill(); c.strokeStyle = '#e2c27a'; c.lineWidth = 1; c.beginPath(); c.moveTo(18.4, -8.4); c.lineTo(17, -3.8); c.moveTo(17.6, -5.6); c.lineTo(6, -2); c.stroke(); c.fillStyle = mix(col, -.38); rr(c, -7.4, -3, 12, 8.6, 2); c.fillStyle = col; rr(c, -6.4, -2.6, 10, 6.6, 1.6); c.fillStyle = '#ecd07c'; c.fillRect(-7.4, 4.8, 12, 1.2);
  }
  /* hazır şəkillər: hər növ bir dəfə çəkilir, tünd kontur əlavə olunur */
  const SP = new Map(), SB = 96, SK = 2.5;
  function sprite(g, col, y, p, z) {
    const E = y < 500 ? 0 : y < 1500 ? 1 : y < 1800 ? 2 : y < 1914 ? 3 : y < 1960 ? 4 : 5, k = g + col + E + p + z; let v = SP.get(k); if (v) return v; const mk = () => { const q = document.createElement('canvas'); q.width = q.height = SB * SK; return q; }, a = mk(), b = mk(), m = mk(), A = a.getContext('2d'), B = b.getContext('2d'), M = m.getContext('2d');
    A.setTransform(SK, 0, 0, SK, SB * SK / 2, SB * SK / 2); G[g](A, z, col, { t: 0, i: 0, mv: 0, fr: 0, y, p }); B.drawImage(a, 0, 0); B.globalCompositeOperation = 'source-in'; B.fillStyle = '#1e1711'; B.fillRect(0, 0, b.width, b.height); for (let i = 0; i < 8; i++) M.drawImage(b, Math.cos(i * .785) * 2.6, Math.sin(i * .785) * 2.6); M.drawImage(a, 0, 0); SP.set(k, m); return m;
  }
  const blit = (c, g, col, y, p, z, x, yy, d) => { c.save(); c.translate(x, yy); if (d < 0) c.scale(-1, 1); c.drawImage(sprite(g, col, y, p, z), -SB / 2, -SB / 2, SB, SB); c.restore(); };
  const jit = (a, b) => { const v = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return v - Math.floor(v) - .5; };
  const G = {
    man(c, s, col, o) { c.save(); c.scale(s / 12, s / 12); human(c, col, o); c.restore(); },
    arc(c, s, col, o) { c.save(); c.scale(s / 12, s / 12); human(c, col, { ...o, w: 'bow', y: Math.min(o.y, 1400) }); c.restore(); },
    cav(c, s, col, o) { c.save(); c.scale(s / 12, s / 12); horse(c, col, o); c.save(); c.translate(-1, -7.5); c.scale(.86, .86); human(c, col, { ...o, w: o.y < 1500 ? 'lance' : 'saber', p: o.p === 3 ? 3 : 0, ride: 1 }); c.restore(); c.restore(); },
    ele(c, s, col) { c.fillStyle = '#85827d'; c.beginPath(); c.ellipse(0, 0, s * 1.15, s * .75, 0, 0, 7); c.fill(); c.beginPath(); c.arc(s * 1.1, -s * .3, s * .5, 0, 7); c.fill(); for (const x of [-.8, -.35, .3, .7]) c.fillRect(s * x, s * .4, s * .28, s * .75); c.strokeStyle = '#85827d'; c.lineWidth = s * .24; c.beginPath(); c.moveTo(s * 1.45, -s * .2); c.quadraticCurveTo(s * 1.9, s * .3, s * 1.5, s * .8); c.stroke(); c.fillStyle = col; rr(c, -s * .5, -s * 1.25, s, s * .6, 3); },
    can(c, s, col, o) { c.save(); c.scale(s / 16, s / 16); for (const [x, y] of [[-20, -4], [-13, 7]]) { c.save(); c.translate(x, y); c.scale(.92, .92); human(c, col, { ...o, w: 'none', p: 0 }); c.restore(); } const md = o.y > 1890; c.strokeStyle = md ? '#4d5540' : '#6e4d2a'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-9, 13); c.lineTo(4, 3); c.stroke(); c.save(); c.translate(3, 1); c.rotate(o.p === 3 ? -.42 : -.3); if (o.p === 3) c.translate(-3, 0); c.fillStyle = md ? '#5f6a4e' : '#a8803a'; rr(c, -9, -3.6, md ? 34 : 27, 7, 2.6); c.fillStyle = md ? '#7d8a68' : '#d9b260'; rr(c, -8, -3, md ? 31 : 24, 2.2, 1); c.fillStyle = md ? '#4a5340' : '#8a6528'; c.fillRect(-9, -4.4, 4, 8.6); c.fillRect(md ? 22 : 15, -4.3, 3.2, 8.4); c.restore(); if (md) { c.fillStyle = col; c.beginPath(); c.moveTo(5, -9); c.lineTo(9, -8); c.lineTo(9, 9); c.lineTo(5, 9); c.fill(); } c.strokeStyle = md ? '#2c302b' : '#5a3d20'; c.lineWidth = 2.6; c.beginPath(); c.arc(3, 8, 7, 0, 7); c.stroke(); c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * .785; c.moveTo(3 - Math.cos(a) * 6, 8 - Math.sin(a) * 6); c.lineTo(3 + Math.cos(a) * 6, 8 + Math.sin(a) * 6); } c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(3, 8, 2.2, 0, 7); c.fill(); c.restore(); },
    cat(c, s, col, o) { c.fillStyle = '#80592f'; c.fillRect(-s, s * .2, s * 2, s * .25); c.strokeStyle = '#5f3f1f'; c.lineWidth = s * .2; c.beginPath(); c.moveTo(-s * .2, s * .3); c.lineTo(o.fr && o.t % 2 < 1 ? s * .8 : -s, -s); c.stroke(); c.fillStyle = col; c.fillRect(-s * .3, -s * .1, s * .5, s * .3); c.beginPath(); c.fillStyle = '#4b321a'; c.arc(-s * .7, s * .6, s * .28, 0, 7); c.arc(s * .7, s * .6, s * .28, 0, 7); c.fill(); },
    mg(c, s, col, o) { c.save(); c.scale(s / 12, s / 12); c.save(); c.translate(-7, 1); human(c, col, { ...o, w: 'none', p: 0 }); c.restore(); c.strokeStyle = '#2b2f31'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(6, 4); c.lineTo(2, 13); c.moveTo(6, 4); c.lineTo(11, 13); c.moveTo(6, 4); c.lineTo(6, 13); c.stroke(); c.fillStyle = '#3f454a'; rr(c, -1, 0, 12, 5, 1.5); c.fillStyle = '#5b646a'; rr(c, 10, 1, 10, 2.8, 1); c.fillStyle = '#8b7a3c'; c.fillRect(2, 5, 5, 4); c.restore(); },
    tank(c, s, col) { c.fillStyle = '#23272c'; rr(c, -s, s * .1, s * 2, s * .52, s * .26); c.fillStyle = '#50565c'; for (let i = -3; i < 4; i++) { c.beginPath(); c.arc(i * s * .27, s * .37, s * .11, 0, 7); c.fill(); } c.fillStyle = col; c.beginPath(); c.moveTo(-s, s * .2); c.lineTo(-s * .8, -s * .15); c.lineTo(s * .8, -s * .15); c.lineTo(s * 1.1, s * .2); c.fill(); rr(c, -s * .55, -s * .58, s, s * .46, s * .12); c.fillRect(s * .3, -s * .45, s * 1.25, s * .14); c.fillStyle = '#ffffff40'; c.fillRect(-s * .48, -s * .56, s * .86, s * .09); },
    ifv(c, s, col) { c.fillStyle = '#23272c'; for (const x of [-.7, -.2, .3, .75]) { c.beginPath(); c.arc(s * x, s * .42, s * .23, 0, 7); c.fill(); } c.fillStyle = col; c.beginPath(); c.moveTo(-s, s * .3); c.lineTo(-s * .95, -s * .25); c.lineTo(s * .6, -s * .25); c.lineTo(s * 1.1, s * .3); c.fill(); rr(c, -s * .3, -s * .5, s * .6, s * .3, 2); c.fillRect(s * .1, -s * .42, s * .8, s * .09); c.fillStyle = '#ffffff40'; c.fillRect(-s * .9, -s * .22, s * 1.4, s * .08); },
    mlr(c, s, col) { G.ifv(c, s, '#6b7050'); c.save(); c.translate(-s * .2, -s * .4); c.rotate(-.4); c.fillStyle = col; rr(c, -s * .7, -s * .35, s * 1.5, s * .5, 2); c.fillStyle = '#1d2022'; for (let i = 0; i < 3; i++) c.fillRect(s * .65, -s * .3 + i * s * .15, s * .18, s * .09); c.restore(); },
    sam(c, s, col) { G.ifv(c, s, '#5f6a55'); c.strokeStyle = '#eceff0'; c.lineWidth = s * .2; for (const k of [-.35, 0, .35]) { c.beginPath(); c.moveTo(s * (k - .3), -s * .3); c.lineTo(s * (k + .35), -s * 1.25); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(s * (k + .35), -s * 1.25, s * .13, 0, 7); c.fill(); } },
    aag(c, s, col) { c.fillStyle = '#3a3f42'; c.fillRect(-s * .8, s * .4, s * 1.6, s * .25); c.fillStyle = col; c.fillRect(-s * .4, 0, s * .8, s * .45); c.strokeStyle = '#26292b'; c.lineWidth = s * .16; c.beginPath(); c.moveTo(-s * .1, s * .1); c.lineTo(s * .7, -s * 1.1); c.moveTo(s * .15, s * .1); c.lineTo(s * .95, -s * 1); c.stroke(); },
    plane(c, s, col) { c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, s * 1.25, s * .2, 0, 0, 7); c.fill(); c.fillRect(-s * .1, -s * 1.2, s * .5, s * 2.4); c.fillRect(-s * 1.15, -s * .45, s * .25, s * .9); c.fillStyle = '#ffffff50'; c.fillRect(-s * .1, -s * 1.2, s * .14, s * 2.4); c.fillStyle = '#222'; c.fillRect(s * 1.2, -s * .5, s * .08, s); },
    jet(c, s, col) { c.fillStyle = '#59636a'; c.beginPath(); c.moveTo(s * .5, 0); c.lineTo(-s * .8, -s * 1.05); c.lineTo(-s * .9, s * 1.05); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(s * 1.5, 0); c.lineTo(-s * 1.1, -s * .25); c.lineTo(-s * 1.1, s * .25); c.fill(); c.fillStyle = '#ffd27a'; c.beginPath(); c.moveTo(-s * 1.1, -s * .14); c.lineTo(-s * 1.7, 0); c.lineTo(-s * 1.1, s * .14); c.fill(); },
    hel(c, s, col, o) { c.fillStyle = '#4e565a'; c.fillRect(-s * 1.6, -s * .1, s * 1.5, s * .2); c.fillRect(-s * 1.65, -s * .35, s * .15, s * .7); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, s * .8, s * .38, 0, 0, 7); c.fill(); c.strokeStyle = '#1c1f21'; c.lineWidth = s * .1; const a = o.t * 22; for (const k of [0, 1.57]) { c.beginPath(); c.moveTo(Math.cos(a + k) * s * 1.35, Math.sin(a + k) * s * 1.35); c.lineTo(-Math.cos(a + k) * s * 1.35, -Math.sin(a + k) * s * 1.35); c.stroke(); } },
    rkt(c, s, col) { G.ifv(c, s, '#5f6a4e'); c.save(); c.translate(-s * .1, -s * .45); c.rotate(-.5); c.fillStyle = '#e8ecee'; rr(c, -s * .95, -s * .17, s * 1.75, s * .34, s * .1); c.fillStyle = col; c.beginPath(); c.moveTo(s * .75, -s * .17); c.lineTo(s * 1.3, 0); c.lineTo(s * .75, s * .17); c.fill(); c.fillRect(-s * .5, -s * .17, s * .16, s * .34); c.beginPath(); c.moveTo(-s * .95, -s * .15); c.lineTo(-s * 1.2, -s * .4); c.lineTo(-s * .6, -s * .15); c.moveTo(-s * .95, s * .15); c.lineTo(-s * 1.2, s * .4); c.lineTo(-s * .6, s * .15); c.fill(); c.restore(); },
    spg(c, s, col) { G.tank(c, s, col); c.save(); c.translate(0, -s * .4); c.rotate(-.42); c.fillStyle = '#3f474c'; c.fillRect(0, -s * .11, s * 1.55, s * .2); c.fillRect(s * 1.4, -s * .17, s * .24, s * .32); c.restore(); },
    mor(c, s, col, o) { c.save(); c.scale(s / 14, s / 14); c.save(); c.translate(-9, 1); human(c, col, { ...o, w: 'none', p: 0 }); c.restore(); c.strokeStyle = '#2b2f31'; c.lineWidth = 2; c.beginPath(); c.moveTo(9, -3); c.lineTo(14, 13); c.stroke(); c.strokeStyle = '#59636a'; c.lineWidth = 5; c.beginPath(); c.moveTo(2, 12); c.lineTo(12, -9); c.stroke(); c.fillStyle = '#2b2f31'; c.fillRect(-3, 12, 10, 2.4); c.restore(); },
    mpd(c, s, col, o) { c.save(); c.scale(s / 13, s / 13); human(c, col, { ...o, w: 'none', p: 0 }); c.save(); c.translate(3, -5); c.rotate(-.5); c.fillStyle = '#4d5a3f'; rr(c, -9, -2, 23, 4, 1.5); c.fillStyle = '#e8ecee'; c.fillRect(13, -1.3, 4, 2.6); c.restore(); c.restore(); },
    chr(c, s, col) { c.save(); c.scale(s / 15, s / 15); c.save(); c.translate(6, 0); horse(c, col, {}); c.restore(); c.fillStyle = col; rr(c, -19, -4, 11, 11, 2); c.strokeStyle = '#7a4d29'; c.lineWidth = 2; c.beginPath(); c.moveTo(-9, 5); c.lineTo(4, 3); c.stroke(); c.beginPath(); c.arc(-14, 9, 5.6, 0, 7); c.stroke(); c.lineWidth = 1; for (let i = 0; i < 3; i++) { const a = i * 1.05; c.beginPath(); c.moveTo(-14 - Math.cos(a) * 5, 9 - Math.sin(a) * 5); c.lineTo(-14 + Math.cos(a) * 5, 9 + Math.sin(a) * 5); c.stroke(); } c.fillStyle = '#d9a877'; c.beginPath(); c.arc(-13, -8, 3.4, 0, 7); c.fill(); c.restore(); },
    boat(c, s, col) { c.strokeStyle = '#6e4d2a'; c.lineWidth = s * .12; c.beginPath(); c.moveTo(0, s * .5); c.lineTo(0, -s * 1.3); c.stroke(); c.fillStyle = '#f3ead6'; c.beginPath(); c.moveTo(s * .08, -s * 1.2); c.quadraticCurveTo(s * 1.1, -s * .5, s * .9, s * .15); c.lineTo(s * .08, s * .15); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(-s * .08, -s); c.lineTo(-s * .8, s * .15); c.lineTo(-s * .08, s * .15); c.fill(); c.fillStyle = '#80592f'; c.beginPath(); c.moveTo(-s * 1.3, s * .3); c.lineTo(s * 1.4, s * .3); c.lineTo(s, s * .95); c.lineTo(-s, s * .95); c.fill(); },
    ship(c, s, col) { c.fillStyle = '#6d7980'; c.beginPath(); c.moveTo(-s * 1.4, s * .25); c.lineTo(s * 1.5, s * .15); c.lineTo(s * 1.1, s * .8); c.lineTo(-s * 1.2, s * .8); c.fill(); c.fillStyle = '#8d999f'; c.fillRect(-s * .6, -s * .25, s, s * .5); c.fillRect(-s * .3, -s * .7, s * .4, s * .5); c.fillStyle = col; c.fillRect(-s * 1.25, s * .55, s * 2.4, s * .14); c.fillStyle = '#3f474c'; c.fillRect(s * .55, -s * .02, s * .6, s * .1); c.fillRect(-s * .13, -s * 1.15, s * .07, s * .5); },
    flat(c, s, col) { c.fillStyle = '#6d7980'; c.beginPath(); c.moveTo(-s * 1.5, 0); c.lineTo(s * 1.6, 0); c.lineTo(s * 1.15, s * .75); c.lineTo(-s * 1.2, s * .75); c.fill(); c.fillStyle = '#434c51'; c.fillRect(-s * 1.5, -s * .1, s * 3.1, s * .16); c.fillStyle = '#8d999f'; c.fillRect(s * .1, -s * .75, s * .45, s * .65); c.fillStyle = col; for (const x of [-1.2, -.6]) { c.beginPath(); c.moveTo(s * (x + .5), -s * .14); c.lineTo(s * x, -s * .4); c.lineTo(s * x, -s * .14); c.fill(); } },
    subm(c, s, col) { c.fillStyle = '#3f4a50'; c.beginPath(); c.ellipse(0, s * .25, s * 1.5, s * .36, 0, 0, 7); c.fill(); c.fillRect(-s * .25, -s * .4, s * .55, s * .5); c.fillRect(0, -s * .85, s * .08, s * .5); c.fillStyle = col; c.fillRect(-s * 1.1, s * .2, s * 2.2, s * .12); },
    uav(c, s, col) { c.fillStyle = '#d5dadd'; c.fillRect(-s * .05, -s * 1.4, s * .28, s * 2.8); c.fillRect(-s, -s * .1, s * 1.9, s * .2); c.fillStyle = col; c.beginPath(); c.arc(s * .8, 0, s * .2, 0, 7); c.fill(); c.fillRect(-s * 1.05, -s * .45, s * .16, s * .9); }
  };
  function drawUnit(c, b, u, sel, mine, o) {
    const t = ty(u), fr = u.s / u.s0, g = t.g || 'man', foot = g === 'man' || g === 'arc', hs = g === 'cav', full = foot ? 12 : hs ? 6 : 3, n = Math.max(1, Math.ceil(fr * full)), col = COL[u.side], y = b.f[u.side].y, dir = (Math.cos(u.a) < 0 ? -1 : 1) * (u.rt ? -1 : 1), z = foot ? 12.5 : g === 'mg' ? 12 : hs ? 13 : 16, alt = t.air ? 26 : 0, melee = range(b, u) < 60;
    if (sel) { c.fillStyle = '#ffffff30'; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(u.x, u.y + 6, 40, 30, 0, 0, 7); c.fill(); c.stroke(); }
    if (u.dg >= 1 && !t.air) { c.strokeStyle = '#5e4a2c'; c.lineWidth = 5; c.beginPath(); c.arc(u.x, u.y + 3, 38, u.a - .8, u.a + .8); c.stroke(); }
    const at = i => { let px, py; if (foot || hs) { const R = foot ? 4 : 3, C = foot ? 3 : 2, gx = foot ? 14 : 30, gy = foot ? 15 : 19; if (u.fm === 'wedge') { const r = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2), q = i - r * (r + 1) / 2; px = 20 - r * (foot ? 12 : 22); py = (q - r / 2) * (foot ? 15 : 20); } else { const f = u.fm === 'sq' ? .8 : 1; px = ((C - 1) / 2 - Math.floor(i / R)) * gx * f; py = (i % R - (R - 1) / 2) * gy * f; } px += jit(u.id, i) * 5; py += jit(i, u.id) * 4; } else { const f = u.fm === 'wedge' ? 1.3 : u.fm === 'sq' ? .7 : 1; px = n === 1 ? 0 : i === 0 ? 15 * f : -13 * f; py = n === 1 ? 0 : i === 0 ? 0 : i === 1 ? -18 : 18; if (n === 2) py = i ? 13 : -13; } return [u.x + px * dir, u.y + py]; };
    if (u.vn > n) for (let i = n; i < u.vn; i++) { const [x, yy] = at(i); if (!t.air) (b.corp ??= []).push([x, yy, foot ? 'man' : g, col, y, z, dir]); } u.vn = n; if (b.corp?.length > 150) b.corp.splice(0, b.corp.length - 150);
    const Q = []; for (let i = 0; i < n; i++) Q.push([...at(i), i]); Q.sort((p, q) => p[1] - q[1]);
    for (const [x, y0, i] of Q) {
      const ph = (o.t * (melee ? 2.2 : foot ? .9 : 1.1) + jit(i, u.id * 3) + 1) % 1, sh = u.fr && !u.rt && ph < (melee ? .4 : .22), p = sh ? 3 : u.mv && !t.air ? 1 + Math.floor(o.t * 6 + i * .5) % 2 : 0, bob = u.mv && !t.air && p !== 3 ? Math.abs(Math.sin(o.t * 9 + i)) * 1.6 : 0, yy = y0 - alt - bob + (melee && sh ? 0 : 0), lx = melee && sh ? x + 5 * dir : x;
      c.fillStyle = '#0003'; c.beginPath(); c.ellipse(lx + 1, y0 + (foot ? 13 : z), foot ? 8 : z * 1.15, foot ? 3 : z * .3, 0, 0, 7); c.fill();
      if (g === 'hel' || g === 'cat' || g === 'ele') { c.save(); c.translate(lx, yy); if (t.air) c.rotate(u.a); else c.scale(dir, 1); G[g](c, z, col, { t: o.t, i: i * 1.7 + u.id, mv: u.mv, fr: u.fr, y, p }); c.restore(); }
      else if (t.air) { c.save(); c.translate(lx, yy); c.rotate(u.a); c.drawImage(sprite(g, col, y, 0, z), -SB / 2, -SB / 2, SB, SB); c.restore(); }
      else blit(c, g, col, y, foot || hs || g === 'can' ? p : 0, z, lx, yy, dir);
      if (sh && g === 'man' && y >= 1500 && ph < .1) { c.fillStyle = '#fff2b8'; c.beginPath(); c.arc(lx + 25 * dir, yy - 2, 3.6, 0, 7); c.fill(); c.fillStyle = '#ffb347aa'; c.beginPath(); c.arc(lx + 27 * dir, yy - 2, 6, 0, 7); c.fill(); } else if (sh && g === 'man' && y >= 1500 && y < 1890) { c.fillStyle = '#eee8da'; c.globalAlpha = .55 - ph * 1.6; c.beginPath(); c.arc(lx + (26 + ph * 40) * dir, yy - 4 - ph * 30, 5 + ph * 22, 0, 7); c.fill(); c.globalAlpha = 1; }
    }
    const bw = 44, by = u.y - (foot ? 54 : 46) - alt; c.fillStyle = '#14100ccc'; rr(c, u.x - bw / 2 - 1.5, by - 1.5, bw + 3, 8, 3); c.fillStyle = fr > .55 ? '#9bd66f' : fr > .3 ? '#f0c04c' : '#ff6b52'; rr(c, u.x - bw / 2, by, Math.max(4, bw * fr), 5, 2);
    if (sel && mine && (u.tx !== null || u.tg)) { const g = u.tg ? b.u.find(e => e.id === u.tg) : { x: u.tx, y: u.ty }; if (g) { c.strokeStyle = u.tg ? '#ff8d78aa' : '#ffffff88'; c.lineWidth = 2; c.setLineDash([5, 6]); c.beginPath(); c.moveTo(u.x, u.y); c.lineTo(g.x, g.y); c.stroke(); c.setLineDash([]); } }
  }
  function tags(c, b, L, sel, o) { // yazılar üst-üstə düşmür: əvvəl seçilənlər, sonra yer qalanlar
    const box = [], k = Math.min(1, o.k || 1); c.textAlign = 'center'; c.lineJoin = 'round';
    for (const u of [...L].sort((p, q) => (sel.has(q.id) ? 1 : 0) - (sel.has(p.id) ? 1 : 0))) { const fl = u.fl && b.t - u.fl < .5, s = sel.has(u.id); if (!s && !o.names && !fl) continue; const l = fl && !s && !o.names ? 'flank!' : o.name(u), fs = (s ? 14 : 13) / k; c.font = `600 ${fs}px "Fira Sans",sans-serif`; const w = c.measureText(l).width / 2 + 4, y = u.y - (ty(u).cat === 'inf' || u.k === 'arc' ? 60 : 52) - (ty(u).air ? 26 : 0); if (box.some(q => Math.abs(q[0] - u.x) < q[2] + w && Math.abs(q[1] - y) < fs * 1.1)) continue; box.push([u.x, y, w]); c.lineWidth = 3 / k; c.strokeStyle = '#14100ce0'; c.strokeText(l, u.x, y); c.fillStyle = fl && !o.names && !s ? '#ffb09f' : '#fff'; c.fillText(l, u.x, y); }
  }
  function draw(c, b, view, dpr, vw, vh, sel, side, o) {
    b.gr ??= ground(b.T); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#1c1a16'; c.fillRect(0, 0, vw, vh); c.setTransform(dpr * view.k, 0, 0, dpr * view.k, (vw / 2 - view.x * view.k) * dpr, (vh / 2 - view.y * view.k) * dpr); c.drawImage(b.gr, 0, 0);
    for (const q of b.tr || []) { const d = q.s === 'A' ? 1 : -1; c.lineCap = 'round'; c.strokeStyle = '#3d2f1b'; c.lineWidth = 15; c.beginPath(); c.moveTo(q.x - d * 6, q.y - 42); c.quadraticCurveTo(q.x + d * 34, q.y, q.x - d * 6, q.y + 42); c.stroke(); c.fillStyle = '#c9b07a'; c.strokeStyle = '#7d6a42'; c.lineWidth = 1.5; for (let i = -3; i < 4; i++) { c.beginPath(); c.ellipse(q.x + d * (24 - i * i * 2.2), q.y + i * 13, 6, 7.5, 0, 0, 7); c.fill(); c.stroke(); } }
    (b.dead ??= []); for (const u of b.u) if (u.out === 1 && !u.mk) { u.mk = 1; b.dead.push([u.x, u.y, ty(u).cat]); } for (const [x, y, k] of b.dead) { c.fillStyle = '#2a221a88'; c.beginPath(); c.ellipse(x, y, 24, 12, 0, 0, 7); c.fill(); if (k !== 'inf') { c.fillStyle = '#6664'; for (let i = 0; i < 3; i++) { const q = (o.t * .4 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(x + q * 14, y - q * 50, 7 + q * 16, 0, 7); c.fill(); } c.globalAlpha = 1; } }
    for (const [x, y, g, col, yr, z, d] of b.corp || []) { c.save(); c.globalAlpha = .62; c.translate(x, y + 9); c.rotate(-1.5 * d); if (d < 0) c.scale(-1, 1); c.drawImage(sprite(g === 'hel' || g === 'cat' || g === 'ele' ? 'man' : g, col, yr, 0, z), -SB / 2, -SB / 2, SB, SB); c.restore(); }
    for (const s of b.duel ? ['A', 'B'] : ['B']) { const h = b.hq[s], k = b.cap[s === 'A' ? 'B' : 'A'] / 12; c.strokeStyle = '#ffffff77'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.arc(h.x, h.y, 80, 0, 7); c.stroke(); c.setLineDash([]); if (k > 0) { c.strokeStyle = COL[s === 'A' ? 'B' : 'A']; c.lineWidth = 7; c.beginPath(); c.arc(h.x, h.y, 80, -1.57, -1.57 + 6.283 * k); c.stroke(); } c.fillStyle = '#3b2c1a'; c.fillRect(h.x - 2, h.y - 66, 4, 70); c.fillStyle = COL[s]; const f = Math.sin(o.t * 3) * 4; c.beginPath(); c.moveTo(h.x + 2, h.y - 66); c.quadraticCurveTo(h.x + 20, h.y - 72 + f, h.x + 42, h.y - 62); c.lineTo(h.x + 42, h.y - 38); c.quadraticCurveTo(h.x + 20, h.y - 46 + f, h.x + 2, h.y - 40); c.fill(); }
    const L = b.u.filter(u => !u.out).sort((p, q) => (ty(p).air || 0) - (ty(q).air || 0) || p.y - q.y); for (const u of L) drawUnit(c, b, u, sel.has(u.id), u.side === side, o);
    tags(c, b, L, sel, o);
    const boom = (x, y, q, r) => { c.globalAlpha = 1 - q; c.fillStyle = '#4b3a26'; for (let i = 0; i < 7; i++) { const a = -.4 - i * .4; c.beginPath(); c.arc(x + Math.cos(a) * r * q * 1.5, y + Math.sin(a) * r * q * 1.7 + r * q * q, r * .16, 0, 7); c.fill(); } c.fillStyle = '#6a6256'; c.beginPath(); c.arc(x, y - r * q * .8, r * (.4 + q * .6), 0, 7); c.fill(); if (q < .5) { c.fillStyle = '#ff8a2c'; c.beginPath(); c.arc(x, y, r * (.4 + q), 0, 7); c.fill(); c.fillStyle = '#fff0b8'; c.beginPath(); c.arc(x, y, r * (.25 + q * .4), 0, 7); c.fill(); } c.globalAlpha = 1; };
    for (const v of b.sv || []) { const q = b.t - v.t; if (q < 0) { c.strokeStyle = '#ff8d5c'; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.arc(v.x, v.y, SVR, 0, 7); c.stroke(); c.setLineDash([]); const f = 1 + q / 1.3; c.fillStyle = b.f[v.s].y < 1450 ? '#3a3026' : '#ffe2a0'; v.g.forEach(([gx, gy], i) => { for (let k = 0; k < 3; k++) { const e = clamp(f * 1.15 - k * .07, 0, 1), X = v.x + Math.cos(i * 2 + k * 2.1) * 45, Y = v.y + Math.sin(i * 2 + k * 2.1) * 40; c.beginPath(); c.arc(gx + (X - gx) * e, gy + (Y - gy) * e - Math.sin(e * Math.PI) * 170, 6, 0, 7); c.fill(); } }); } else for (let k = 0; k < 9; k++) { const z = (q - k * .07) / .9; if (z > 0 && z < 1) boom(v.x + Math.cos(k * 2.4) * k * 8.5, v.y + Math.sin(k * 2.4) * k * 7.5, z, 24); } }
    // atəş izləri
    const m = new Map(b.u.map(u => [u.id, u])); for (const u of L) { const e = u.fr && m.get(u.fr); if (!e || e.out) continue; const t = ty(u), big = gun(u), ph = (o.t * (t.cat === 'art' ? .9 : 2.6) + u.id * .37) % 1, ay = t.air ? -26 : 0, by = ty(e).air ? -26 : 0, x1 = u.x, y1 = u.y + ay, x2 = e.x, y2 = e.y + by, old = b.f[u.side].y < 1450; if (range(b, u) < 60) { c.strokeStyle = '#fff9'; c.lineWidth = 2; const a = o.t * 14 + u.id; c.beginPath(); c.moveTo((x1 + x2) / 2 + Math.cos(a) * 12, (y1 + y2) / 2 - 8 + Math.sin(a) * 9); c.lineTo((x1 + x2) / 2 - Math.cos(a) * 12, (y1 + y2) / 2 - 8 - Math.sin(a) * 9); c.stroke(); continue; } const arcH = t.cat === 'art' && t.r > 160 ? (big ? 110 : 70) : 0, x = x1 + (x2 - x1) * ph, y = y1 + (y2 - y1) * ph - Math.sin(ph * Math.PI) * arcH; if (arcH) { c.fillStyle = old ? '#3a3026' : '#ffe2a0'; if (big) { c.globalAlpha = .35; for (let i = 1; i < 5; i++) { const q = Math.max(0, ph - i * .025); c.beginPath(); c.arc(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q - Math.sin(q * Math.PI) * arcH, 5 - i * .7, 0, 7); c.fill(); } c.globalAlpha = 1; } c.beginPath(); c.arc(x, y, big ? 5.5 : 3.5, 0, 7); c.fill(); } else { const l = Math.atan2(y2 - y1, x2 - x1); c.strokeStyle = old ? '#4a3a26' : '#ffe9b0'; c.lineWidth = t.hard || t.air ? 3 : 1.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(l) * 16, y - Math.sin(l) * 16); c.stroke(); } if (big && ph < .3 && !old) { c.fillStyle = '#e9e2d2'; c.globalAlpha = .7 - ph * 2.2; c.beginPath(); c.arc(x1 + Math.cos(u.a) * (24 + ph * 40), y1 - 6 - ph * 30, 9 + ph * 40, 0, 7); c.fill(); c.globalAlpha = 1; } if (big && (ph > .93 || ph < .22)) boom(x2 + Math.sin(u.id) * 10, y2 + 4, ph > .93 ? (ph - .93) * 3.4 : .24 + ph * 3.4, 17); if (!old && ph < .2) { c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(x1 + Math.cos(u.a) * 18, y1 - 2 + Math.sin(u.a) * 10, 5, 0, 7); c.fill(); } if (ph > .85) { c.fillStyle = t.cat === 'art' || t.hard || t.air ? '#ffb35c' : '#d8c6a0'; c.globalAlpha = (1 - ph) * 5; c.beginPath(); c.arc(x2 + Math.sin(u.id) * 10, y2 + 4, t.cat === 'art' || t.air ? 15 : 7, 0, 7); c.fill(); c.globalAlpha = 1; } }
  }
  const ICO = {}, SHIP = { gal: 'boat', sai: 'boat', iro: 'ship', des: 'ship', lst: 'ship', car: 'flat', sub: 'subm' };
  const icon = (k, y) => ICO[k] ??= sprite(TYPES[k].g || SHIP[k], '#d9392b', y, 0, ['can', 'chr'].includes(TYPES[k].g) ? 21 : TYPES[k].g === 'ele' ? 23 : 26).toDataURL();
  const hasIco = k => ICO[k] !== undefined;
  return { icon, hasIco, reinforce, W, H, DT, COL, create, step, think, salvo, ammo, svWait, guns, SVR, cmd, auto, losses, sum, snap, unsnap, draw, G, range, sprite };
})();


/* net.js */
// Onlayn otaq və bulud yaddaşı. claude.ai-dən kənarda səssizcə söndürülür.
const Net = (() => {
  let ws = null, room = null, db = null, uid = null, state = 'off', cb = () => { };
  // yalnız localhost-da yoxlama üçün: iki vərəq arasında otaq
  function mock() {
    const id = Math.random().toString(36).slice(2, 10); const mk = n => { const ch = new BroadcastChannel('tx-' + n), ps = new Map(), hs = new Set(); let me = {}; const fire = () => hs.forEach(h => h({ peers: api.peers() })); const send = () => ch.postMessage({ id, me }); ch.onmessage = e => { if (e.data.bye) ps.delete(e.data.id); else { if (!ps.has(e.data.id)) send(); ps.set(e.data.id, { p: e.data.me, t: Date.now() }); } fire(); };
      const iv = setInterval(send, 1000), api = { peers: () => [{ peer: id, sameTab: true, isMe: true, kind: 'viewer', presence: me }, ...[...ps].map(([k, v]) => ({ peer: k, sameTab: false, isMe: false, kind: 'viewer', presence: v.p }))], presence: async p => { me = { ...me, ...p }; for (const k in me) if (me[k] === null) delete me[k]; send(); fire(); }, onPeers: h => { hs.add(h); queueMicrotask(fire); return () => hs.delete(h); }, connected: () => true, leave: async () => { ch.postMessage({ id, bye: 1 }); clearInterval(iv); ch.close(); } }; addEventListener('pagehide', () => { try { ch.postMessage({ id, bye: 1 }); } catch { } }); return api; };
    return { ...mk('lobby'), join: async n => mk(n) };
  }
  /* öz saytında: Google hesabı (Firebase), kampaniyalar və otaqlar onun bazasında */
  let user = null, auth = null, bs = null; // bs: {id, list, put}, oyunda olmayanların müdafiə qüvvəsi (bases/<oyunçu>)
  const FV = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-', js = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
  function frm(rt, u, name) { // otaq: rooms/<ad>/<oyunçu> = {u, j, t}
    const base = rt.ref('rooms/' + name), mine = base.push(), id = mine.key, ps = new Map(), hs = new Set(); let me = {}, up = true, last = ''; const fire = () => hs.forEach(h => h[0]());
    const send = () => { const j = JSON.stringify(me); last = j; return mine.set({ u, j, t: firebase.database.ServerValue.TIMESTAMP }); }; mine.onDisconnect().remove();
    const put = s => { const v = s.val(); if (s.key === id || typeof v?.j !== 'string') return; try { const p = JSON.parse(v.j); if (p && typeof p === 'object') ps.set(s.key, p); } catch { } fire(); }, bad = () => { up = false; hs.forEach(h => h[1]?.()); };
    base.on('child_added', put, bad); base.on('child_changed', put); base.on('child_removed', s => { ps.delete(s.key); fire(); }); const con = rt.ref('.info/connected'); let first = 1; const cn = s => { if (s.val() && !first && last) { mine.onDisconnect().remove(); send().catch(() => { }); } if (s.val()) first = 0; }; con.on('value', cn);
    return { peers: () => [{ peer: id, sameTab: true, isMe: true, kind: 'viewer', presence: me }, ...[...ps].map(([k, p]) => ({ peer: k, sameTab: false, isMe: false, kind: 'viewer', presence: p }))], presence: async p => { me = { ...me, ...p }; for (const k in me) if (me[k] === null) delete me[k]; if (JSON.stringify(me) !== last) await send(); }, onPeers: (h, e) => { const x = [h, e]; hs.add(x); queueMicrotask(h); return () => hs.delete(x); }, connected: () => up, leave: async () => { base.off(); con.off('value', cn); hs.clear(); await mine.remove().catch(() => { }); }, join: async n => frm(rt, u, n) };
  }
  async function fire(cfg) {
    state = 'wait'; try { await js(FV + 'app-compat.js'); await js(FV + 'auth-compat.js'); await js(FV + 'database-compat.js'); } catch { state = 'off'; return cb('peers'); }
    firebase.initializeApp(cfg); auth = firebase.auth(); auth.languageCode = 'az'; const rt = firebase.database();
    auth.onAuthStateChanged(async u => {
      if (room) { await room.leave(); room = null; } user = u; uid = u?.uid || null; db = bs = ws = null; if (!u) { state = 'login'; cb('out'); return cb('peers'); }
      db = { doc: () => { const r = rt.ref('users/' + uid); return { get: async () => { const s = await r.get(); return { exists: s.exists(), data: () => s.val() }; }, set: v => r.set(v) }; } }; { const id = uid; bs = { id, list: async () => { const v = (await rt.ref('bases').get()).val() || {}; return Object.entries(v).map(([k, x]) => [k, x?.j]); }, put: j => rt.ref('bases/' + id).set({ j }) }; const wr = k => rt.ref('worlds/' + k); ws = { id, own: async k => (await wr(k).child(id).get()).val()?.j || null, put: (k, n, w) => wr(k).child(id).set({ j: JSON.stringify({ n, w: { [k]: w } }), t: firebase.database.ServerValue.TIMESTAMP }), del: k => wr(k).child(id).remove(), sub: (k, f) => { const q = wr(k).orderByChild('t').limitToLast(150), h = q.on('value', s => f(Object.entries(s.val() || {}).map(([u, x]) => [u, x?.j])), () => { }); return () => q.off('value', h); } }; } room = frm(rt, uid, 'lobby'); state = 'on'; room.onPeers(() => cb('peers'), () => { state = 'off'; room = null; cb('peers'); }); cb('cloud'); cb('peers');
    });
  }
  async function login() {
    if (!auth) return 'No internet, or sign-in is still loading'; const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    try { await auth.signInWithPopup(p); return ''; } catch (e) { return e.code === 'auth/popup-blocked' ? 'The browser blocked the window: allow pop-ups' : /closed|cancelled/.test(e.code) ? 'Sign-in was cancelled' : e.code === 'auth/unauthorized-domain' ? 'This site is not on the list of allowed domains in Firebase' : 'Sign-in failed, try again'; }
  }
  /* Hesabsız dost otağı: cihazlar birbaşa bir-birinə qoşulur (WebRTC, PeerJS serveri yalnız tanış edir).
     Otağı ilk açan ortada durur, qalanları ona qoşulur; o çıxsa, yerini başqası tutur. M: açar → [mətn, vaxt], hərə yalnız öz açarını yazır.
     keep: sənədlər qalır (canlı otaq), yoxsa çıxanın yazısı silinir (döyüş otağı) */
  const canP = () => !window.claude && !window.TX_FIREBASE && typeof RTCPeerConnection !== 'undefined', rk = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), x => (x % 36).toString(36)).join('');
  let plib = null; const lib = () => plib ||= (window.Peer ? Promise.resolve() : js('peer.js')).catch(e => { plib = null; throw e; });
  function star(name, id, keep, M, f) {
    const hub = 'taleyxr-' + name, C = new Map(); let peer = null, host = 0, dead = 0, tm = 0, up = 0; const now = () => Date.now(), own = () => M.has(id) ? [[id, ...M.get(id)]] : [], all = () => host || keep ? [...M].map(([k, v]) => [k, ...v]) : own();
    const out = (m, no) => { for (const c of C.keys()) if (c !== no && c.open) try { c.send(m); } catch { } };
    const again = () => { up = 0; clearTimeout(tm); if (!dead) tm = setTimeout(open, 1200 + Math.random() * 2500); };
    const drop = c => { const s = C.get(c); if (!s) return; C.delete(c); try { c.close(); } catch { } if (host) { if (!keep && s.k.size) { for (const k of s.k) M.delete(k); out({ x: [...s.k] }); } } else { if (!keep) for (const k of [...M.keys()]) if (k !== id) M.delete(k); again(); } f(); };
    const recv = (c, m) => { const s = C.get(c); if (!s || !m || typeof m !== 'object') return; s.at = now(); const ch = []; let x = 0;
      if (Array.isArray(m.s)) for (const e of m.s.slice(0, 30)) { if (!Array.isArray(e)) continue; const [k, v, t] = e, o = M.get(k); if (typeof k !== 'string' || !/^[\w-]{4,40}$/.test(k) || k === id || typeof v !== 'string' || v.length > 2e5 || !Number.isFinite(t) || (o ? o[1] >= t : M.size >= 24)) continue; M.set(k, [v, t]); s.k.add(k); ch.push([k, v, t]); }
      if (Array.isArray(m.x) && !host && !keep) for (const k of m.x) if (k !== id && M.delete(k)) x = 1; if (ch.length && host) out({ s: ch }, c); if (!host && !up) { up = 1; x = 1; } if (ch.length || x) f(); };
    const add = c => { c.on('open', () => { if (dead) return c.close(); C.set(c, { at: now(), k: new Set() }); c.send({ s: all() }); f(); }); c.on('data', m => recv(c, m)); c.on('close', () => drop(c)); c.on('error', () => drop(c)); };
    const reset = () => { const p = peer; peer = null; host = 0; C.clear(); try { p?.destroy(); } catch { } };
    function open() { if (dead) return; clearTimeout(tm); reset(); const P = peer = new Peer(hub, { debug: 0 });
      P.on('open', () => { if (P === peer) { host = 1; up = 1; f(); } }); P.on('connection', c => { if (P === peer && C.size < 20) add(c); else c.close(); }); P.on('disconnected', () => { if (P === peer && host && !dead) setTimeout(() => { try { if (P === peer && P.disconnected && !P.destroyed) P.reconnect(); } catch { } }, 2000); });
      P.on('error', e => { if (P !== peer || dead) return; if (e.type === 'unavailable-id') join(); else if (!host) again(); }); }
    function join() { reset(); const P = peer = new Peer({ debug: 0 }); P.on('open', () => { if (P !== peer) return; const c = P.connect(hub, { reliable: true }); add(c); tm = setTimeout(() => { if (P === peer && !c.open) again(); }, 9000); }); P.on('error', () => { if (P === peer && !C.size) again(); }); }
    const iv = setInterval(() => { out({ p: 1 }); for (const [c, s] of [...C]) if (now() - s.at > 30000) drop(c); }, 5000), bye = () => { dead = 1; clearTimeout(tm); clearInterval(iv); removeEventListener('pagehide', off); reset(); }, off = e => { if (!e.persisted) bye(); }; addEventListener('pagehide', off); open();
    return { M, set(v) { M.set(id, [v, Math.max(now(), (M.get(id)?.[1] || 0) + 1)]); out({ s: own() }); }, up: () => up, n: () => C.size, bye };
  }
  function prm(name) { // döyüş otağı: bax frm
    const id = rk(), hs = new Set(), pc = new Map(); let me = {}; const s = star(name, id, 0, new Map(), () => hs.forEach(h => h())), P = (k, v) => { const o = pc.get(k); if (o && o[0] === v) return o[1]; let p = null; try { p = JSON.parse(v); } catch { } if (!p || typeof p !== 'object') p = {}; pc.set(k, [v, p]); return p; };
    return { peers: () => [{ peer: id, sameTab: true, isMe: true, kind: 'viewer', presence: me }, ...[...s.M].filter(([k]) => k !== id).map(([k, [v]]) => ({ peer: k, sameTab: false, isMe: false, kind: 'viewer', presence: P(k, v) }))], presence: async p => { me = { ...me, ...p }; for (const k in me) if (me[k] === null) delete me[k]; const j = JSON.stringify(me); if (s.M.get(id)?.[0] !== j) s.set(j); }, onPeers: h => { hs.add(h); queueMicrotask(h); return () => hs.delete(h); }, connected: () => !!s.up(), leave: async () => { hs.clear(); s.bye(); }, join: async n => prm('b-' + n) };
  }
  let lbn = ''; async function lobby(g) { if (!canP() || (room && !lbn) || g === lbn) return; lbn = g; room?.leave(); room = null; state = g ? 'wait' : 'off'; cb('peers'); if (!g) return; try { await lib(); } catch { if (lbn === g) { lbn = ''; state = 'off'; cb('peers'); } return; } if (lbn !== g) return; room = prm('d-' + g); state = 'on'; room.onPeers(() => cb('peers')); cb('peers'); }
  /* canlı otağın sənədləri: hər cihazda surəti qalır, ona görə dost çıxandan sonra da otaq itmir */
  let rmc = null, pid = ''; const RM = () => { if (rmc) return rmc; try { rmc = JSON.parse(localStorage.getItem('taley-rm')) || {}; } catch { rmc = {}; } try { pid = localStorage.getItem('taley-pid') || ''; if (!pid) localStorage.setItem('taley-pid', pid = 'p' + rk() + rk()); } catch { pid ||= 'p' + rk() + rk(); } return rmc; }, rmS = {};
  let rmT = 0; const rmSave = () => { clearTimeout(rmT); rmT = setTimeout(() => { try { localStorage.setItem('taley-rm', JSON.stringify(rmc)); } catch { } }, 400); };
  const p2 = { get id() { RM(); return pid; }, own: async k => RM()[k]?.[pid]?.[0] || null, st: k => rmS[k] ? { up: rmS[k].up(), n: rmS[k].n() } : null,
    put: async (k, n, w) => { const v = JSON.stringify({ n, w: { [k]: w } }); if (rmS[k]) rmS[k].set(v); (RM()[k] ||= {})[pid] = rmS[k]?.M.get(pid) || [v, Date.now()]; rmSave(); }, del: async k => { rmS[k]?.bye(); delete rmS[k]; delete RM()[k]; rmSave(); },
    sub(k, f) { const D = RM()[k] ||= {}, M = new Map(Object.entries(D)); let dead = 0, go = 0; const g = () => { if (dead || !go) return; for (const [u, v] of M) D[u] = v; rmSave(); f([...M].map(([u, v]) => [u, v[0]])); }, st = () => { if (!go) { go = 1; g(); } }, t = setTimeout(st, M.size ? 50 : 8000); // əvvəl dostu gözlə ki, yaxın yerdən başlayasınız
      lib().then(() => { if (dead) return; const s = rmS[k] = star('w-' + k, pid, 1, M, () => { if (s?.up()) st(); g(); }); }).catch(st); return () => { dead = 1; clearTimeout(t); rmS[k]?.bye(); delete rmS[k]; }; } };
  async function init() {
    const c = window.claude; state = 'wait'; if (!c && window.TX_FIREBASE) return fire(window.TX_FIREBASE);
    if (c?.use) {
      c.use('db').then(async d => { db = d; const u = await c.use('user'); uid = await u?.id?.(); if (uid) { const id = uid; bs = { id, list: async () => { const s = await d.collection('bases').limit(200).get(); return s.docs.map(x => [x.id, x.data()?.j]); }, put: j => d.doc('bases/' + id).set({ j }) }; let mine = null; const me = d.doc('worlds/' + id), rd = async () => { if (!mine) { const s = await me.get(); if (s.metadata?.fromCache) throw new Error('cache'); mine = s.exists ? JSON.parse(s.data().j) : { n: '', w: {} }; } return mine; }, wr = () => me.set({ j: JSON.stringify(mine), at: Date.now() }); ws = { id, own: async k => { mine = null; const m = await rd(); return m.w[k] ? JSON.stringify(m) : null; }, put: async (k, n, w) => { const m = await rd(); m.n = n; m.w[k] = w; await wr(); }, del: async k => { const m = await rd(); delete m.w[k]; await wr(); }, sub: (k, f) => d.collection('worlds').orderBy('at', 'desc').limit(150).onSnapshot(s => f(s.docs.map(x => [x.id, x.data()?.j])), () => { }) }; } cb('cloud'); }).catch(() => { });
      room = await c.use('room').catch(() => null);
    } else if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]p2p/.test(location.search)) { room = mock(); let id = sessionStorage.txid ||= 'u' + Math.random().toString(36).slice(2, 10); const all = () => JSON.parse(localStorage.getItem('tx-bases') || '{}'); bs = { id, list: async () => Object.entries(all()), put: async j => localStorage.setItem('tx-bases', JSON.stringify({ ...all(), [id]: j })) }; const W = () => JSON.parse(localStorage.getItem('tx-worlds') || '{}'), P = v => localStorage.setItem('tx-worlds', JSON.stringify(v)); ws = { id, own: async k => W()[k]?.[id] || null, put: async (k, n, w) => { const a = W(); (a[k] ||= {})[id] = JSON.stringify({ n, w: { [k]: w } }); P(a); }, del: async k => { const a = W(); delete a[k]?.[id]; P(a); }, sub: (k, f) => { const g = () => f(Object.entries(W()[k] || {})), t = setInterval(g, 1000); setTimeout(g); return () => clearInterval(t); } }; }
    state = room ? 'on' : 'off'; if (room) room.onPeers(() => cb('peers'), () => { state = 'off'; room = null; cb('peers'); }); cb('peers');
  }
  const path = () => `data/users/${uid}/taley`;
  return { init, login, logout: () => auth?.signOut(), google: () => !window.claude && !!window.TX_FIREBASE, user: () => user && { name: user.displayName || 'Google account', mail: user.email || '' }, on: f => cb = f, get state() { return state; }, me: () => room?.peers().find(p => p.sameTab)?.peer, peers: () => room ? room.peers().filter(p => !p.sameTab && p.kind !== 'agent' && p.presence?.pl) : [], set: p => room?.presence(p).catch(() => { }), join: n => room.join(n), bases: () => bs, worlds: () => ws, p2p: () => canP() ? p2 : null, canP, p2on: () => !!lbn, lobby,
    cloud: () => !!(db && uid), // keşdən gələn cavab sübut deyil: yalnız serverin cavabına güvən
    read: async () => { const s = await db.doc(path()).get(); if (s.metadata?.fromCache) throw new Error('cache'); return s.exists ? JSON.parse(s.data().j) : null; }, write: d => db.doc(path()).set({ j: JSON.stringify(d), at: Date.now() }) };
})();


/* ui.js */
// Xəritə, ölkə ekranları və yaddaş
const E = Engine, $ = i => document.getElementById(i), KEY = 'taley-2';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const nfC = [], nf = (x, d = 0) => (nfC[d] ??= new Intl.NumberFormat('en', { maximumFractionDigits: d })).format(x || 0);
const num = x => { const a = Math.abs(x); return a >= 1e9 ? nf(x / 1e9, 2) + ' bn' : a >= 1e6 ? nf(x / 1e6, 1) + ' M' : a >= 1e4 ? nf(x / 1e3, a < 1e5 ? 1 : 0) + ' K' : nf(Math.round(x)); };
const usd = m => { const a = Math.abs(m), s = m < 0 ? '−$' : '$'; return a < 1e-6 ? '$0' : s + (a >= 1e6 ? nf(a / 1e6, 2) + ' tn' : a >= 1e3 ? nf(a / 1e3, 1) + ' bn' : a >= 1 ? nf(a, a < 10 ? 1 : 0) + ' M' : nf(a * 1e3, a < .01 ? 1 : 0) + ' K'); };
const pw = x => x >= 10 ? nf(x) : nf(x, 1);
const ys = y => y < 0 ? `${-y} BC` : String(y);
const MON = 'January February March April May June July August September October November December'.split(' ');
const btn = (act, label, arg = '', cls = '', dis) => `<button data-a="${act}" data-v="${esc(arg)}" class="${cls}" ${dis ? `aria-disabled="true"${typeof dis === 'string' ? ` data-why="${esc(dis)}"` : ''}` : ''}>${label}</button>`;
const off = b => b.disabled || b.getAttribute('aria-disabled') === 'true';
/* sönük düymə susmasın: niyə işləmədiyini desin */
function whyOff(a, v) {
  const m = S?.m, p = +v; if (a === 'advert' && m.ad) return `The campaign is running, ${PL(m.ad, 'weeks')} left`; if (a === 'levy') return `Wait ${PL(E.levyWait(), 'weeks')} before collecting again`; if (a === 'take') return `The chest will be ready in ${PL(E.box().wait, 'weeks')}`; if (a === 'loan') return 'You have no loan to repay';
  if (a === 'dev' && (S.dev[p] || 0) >= 8) return 'Already at the top level'; if (a === 'fort' && (S.forts[p] || 0) >= 5) return 'Already at the top level'; if (a === 'build') { if (m.bl[v] >= 10) return 'Already at the top level'; if (m.ord.some(o => o.b)) return 'Only one state building at a time, wait for the current one'; } if (a === 'mcap' && E.capOrd()) return 'The capital is already being moved'; if (a === 'site') { const [q, k] = v.split(' '), e = E.siteNo(+q, k); if (typeof e === 'string' && e) return e; }
  if (a === 'modern' && m.mod[v] >= 10) return 'Already at the top level'; if (a === 'msend') return 'Choose how many to send'; if (a === 'demand') return 'The enemy does not accept these terms yet: win battles and weaken it';
  if (a === 'pact') return E.pactInfo(p).no || `The gift costs ${usd(E.pactInfo(p).cost)}, you have ${usd(m.cash)}`; if (a === 'vas') return E.vasInfo(p).no; if (a === 'merc' && E.mercInfo().left < 1) return 'No mercenaries left, wait a few weeks'; if ((a === 'recruit' || a === 'rset') && E.recruitInfo(F).pool < 1) return 'No suitable people left: change the age or the province';
  if (a === 'peace') return E.peaceInfo(p).ok ? 'Not enough money for peace' : 'The enemy does not agree to peace now, wait a little or win a battle'; if (a === 'invite') return S ? 'This player is in a battle now or has no campaign' : 'Open a campaign first'; if (a === 'sell') return 'You have no equipment to sell';
  return m ? `Not enough money: you have ${usd(m.cash)}` : 'This button does not work right now';
}
const kv = o => `<div class="kv">${o.map(([k, v, c]) => `<div><b class="${c || ''}">${v}</b><span>${k}</span></div>`).join('')}</div>`;
const tbl = r => `<table>${r.map(x => `<tr><td>${x[0]}<td>${x[1]}`).join('')}</table>`;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let S = null, tab = 'me', sel = -1, spd = 0, spd0 = 0, spdL = 1, last = 0, dirty = true, ownDirty = true, ready = false, busy = false, owed = 0;
let store = { slots: [], cur: null, xp: 0, wins: 0, del: {}, nick: '' }, NY = 2026, pick = 0, query = '';
const F = { a0: 18, a1: 35, reg: -1, vol: 1, wk: 8, n: 0 }; let how = 'make', pv = 'prov', wq = '', ws = 'pw', wall = 0;
const tname = (k, y) => k === 'inf' ? infName(y) : TYPES[k].name;

/* ---------- xəritə ---------- */
const map = $('map'), over = $('over'), mapX = map.getContext('2d'), buf = document.createElement('canvas'), cx = buf.getContext('2d'), ox = over.getContext('2d'), st = $('stage');
const W = 2000, view = { x: 1270, y: 420, k: 1 }; let shp = [], arcs = [], arcL = [], arcO = [], bpath = null, bpathL = null, coast = null, coastL = null, labels = [], vw = 0, vh = 0, dpr = 1;
const X = lon => (lon + 180) / 360 * W, Y = lat => { const r = Math.PI / 180 * clamp(lat, -58, 84); return 560 - 1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * r)) * W / 6.2832; };
function buildMap(w) {
  const t = w.topo, { scale: [sx, sy], translate: [tx, ty] } = t.transform;
  arcs = t.arcs.map(a => { let x = 0, y = 0; return a.map(p => { x += p[0]; y += p[1]; return [X(x * sx + tx), Y(y * sy + ty)]; }); });
  arcO = arcs.map(() => []); arcL = arcs.map(a => { if (a.length < 9) return a; const r = [a[0]]; for (let i = 1; i < a.length - 1; i++) { const q = r[r.length - 1]; if (Math.abs(a[i][0] - q[0]) + Math.abs(a[i][1] - q[1]) > .4) r.push(a[i]); } r.push(a[a.length - 1]); return r.length < 4 ? a : r; }); // uzaqdan baxanda sadə xətlər
  shp = t.objects.p.geometries.map((g, i) => {
    const path = new Path2D(), low = new Path2D(), b = [1e9, 1e9, -1e9, -1e9], p = w.prov[i], c = [X(p[2]), Y(p[3])];
    for (const poly of !g.type ? [] : g.type === 'Polygon' ? [g.arcs] : g.arcs) for (const ring of poly) { let f = 1; for (const a of ring) { const k = a < 0 ? ~a : a; if (!arcO[k].includes(i)) arcO[k].push(i); for (const [x, y] of a < 0 ? arcs[k].slice().reverse() : arcs[k]) { f ? path.moveTo(x, y) : path.lineTo(x, y); f = 0; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } } path.closePath(); f = 1; for (const a of ring) { const k = a < 0 ? ~a : a; for (const [x, y] of a < 0 ? arcL[k].slice().reverse() : arcL[k]) { f ? low.moveTo(x, y) : low.lineTo(x, y); f = 0; } } low.closePath(); }
    if (!g.type) { path.arc(c[0], c[1], .7, 0, 7); low.arc(c[0], c[1], .7, 0, 7); b[0] = c[0] - .7; b[1] = c[1] - .7; b[2] = c[0] + .7; b[3] = c[1] + .7; }
    return { path, low, b, c, dot: !g.type, ar: p[4] };
  });
}
const own = i => S ? S.own[i] : E.scenario(NY).own[i];
const LAND = ['#d9c58e', '#c2ae72', '#e6d6a8', '#b7a878', '#d6b37c', '#c9b98f', '#e0c795', '#a9a06c', '#cfa876', '#d8cfa4', '#b89c68', '#e9ddbb'];
const HITC = '#050505', hitW = {}, hitOn = i => S?.hits?.[i] && S.week - S.hits[i].w <= 16 && !(hitW[i] > performance.now()); // raket çatana qədər rəng dəyişmir
/* zərbə izi: vilayət öz rəngində qalır, üstündə balaca yanıq çuxurlar olur; zərbə çoxaldıqca çuxur da çoxalır */
const crP = {}, crX = document.createElement('canvas').getContext('2d');
function crPts(i) { // vilayətin içində bir-birindən aralı 22 nöqtə, həmişə eyni yerdə
  if (crP[i]) return crP[i]; const s = shp[i], [x0, y0, x1, y1] = s.b, L = []; let q = i * 7919 + 13; const R = () => (q = (q * 16807 + 11) % 2147483647) / 2147483647;
  for (let n = 0; n < 22; n++) { let b = null, bd = -1; for (let t = 0; t < 26; t++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0); if (!crX.isPointInPath(s.path, x, y)) continue; const d = L.reduce((m, p) => Math.min(m, Math.hypot(p[0] - x, p[1] - y)), 1e9); if (d > bd) { bd = d; b = [x, y, .7 + R() * .7, R() * 6.28]; } } if (b) L.push(b); }
  return crP[i] = L.length ? L : [[s.c[0], s.c[1], 1, 0]];
}
function craters(i) {
  const s = shp[i], h = S.hits[i], r0 = clamp(Math.sqrt((s.b[2] - s.b[0]) * (s.b[3] - s.b[1])) * .032, 1.1 / view.k, 7 / view.k), L = crPts(i), n = Math.min(L.length, 5 + h.n * 3), cl = r0 * view.k > 2; cx.save(); if (cl) cx.clip(s.path); // uzaqdan baxanda kəsməyə ehtiyac yoxdur
  const dot = (x, y, r, c, a) => { cx.globalAlpha = a; cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); }, F = clamp(1.1 - (S.week - h.w) / 40, .7, 1);
  if (!cl) { for (const [q, c, o] of [[1.9, '#1a120b', .28], [1, HITC, 1]]) { cx.globalAlpha = o * F; cx.fillStyle = c; cx.beginPath(); for (let j = 0; j < n; j++) { const [x, y, m] = L[j], r = r0 * m * q; cx.moveTo(x + r, y); cx.arc(x, y, r, 0, 7); } cx.fill(); } cx.restore(); return; } // uzaqdan: sadə nöqtələr
  for (let j = 0; j < n; j++) { const [x, y, m, a] = L[j], r = r0 * m; dot(x, y, r * 1.9, '#1a120b', .28 * F); // yanıq həlqə
    if (r * view.k > 2.2) { for (let t = 0; t < 6; t++) { const g = a + t * 1.05, d = r * (1.9 + (t * 37 % 10) / 14); dot(x + Math.cos(g) * d, y + Math.sin(g) * d, r * .2, '#1a120b', .6 * F); } dot(x, y, r * 1.18, '#c9a878', .75 * F); } // atılan torpaq və kənar
    dot(x, y, r, '#2a1c12', F); dot(x - r * .14, y - r * .16, r * .74, HITC, F); }
  cx.restore(); cx.globalAlpha = 1;
}
function color(o) {
  if (S) { if (o === S.me) return '#d8392b'; if (E.warWith(o, S.me)) return '#3f454c'; if (E.vas(o)) return '#c98fb8'; if (E.isLord(o)) return '#7d5ba6'; if (S.pacts.includes(o) || (E.treaty(o, S.me) && E.allied(o, S.me))) return '#74b3a2'; } else if (o === pick) return '#d8392b';
  return LAND[(o * 7 + (o >> 3)) % 12];
}
function rebuild() { // sərhəd xətti və ad yerləri
  ownDirty = false; const line = (P, a) => a.forEach(([x, y], i) => i ? P.lineTo(x, y) : P.moveTo(x, y)); if (!coast) { coast = new Path2D(); coastL = new Path2D(); arcO.forEach((o, k) => { if (o.length === 1) { line(coast, arcs[k]); line(coastL, arcL[k]); } }); }
  bpath = new Path2D(); bpathL = new Path2D(); const oo = S ? S.own : E.scenario(NY).own; arcO.forEach((o, k) => { if (!o.length || (o.length > 1 && oo[o[0]] === oo[o[1]])) return; line(bpath, arcs[k]); line(bpathL, arcL[k]); });
  const seen = new Uint8Array(shp.length), best = {}, PR = i => E.P(i);
  for (let i = 0; i < shp.length; i++) if (!seen[i]) { const o = own(i), q = [i]; seen[i] = 1; let A = 0, sx = 0, sy = 0; for (let h = 0; h < q.length; h++) { const p = q[h], a = shp[p].ar; A += a; sx += shp[p].c[0] * a; sy += shp[p].c[1] * a; for (const j of PR(p)[8]) if (!seen[j] && own(j) === o) { seen[j] = 1; q.push(j); } } if (!best[o] || A > best[o].A) { const mx = sx / A, my = sy / A, n = q.reduce((m, p) => Math.hypot(shp[p].c[0] - mx, shp[p].c[1] - my) < Math.hypot(shp[m].c[0] - mx, shp[m].c[1] - my) ? p : m); best[o] = { A, x: (mx + shp[n].c[0] * 2) / 3, y: (my + shp[n].c[1] * 2) / 3, o: +o }; } }
  labels = Object.values(best).sort((a, b) => b.A - a.A);
}
function size() { const r = st.getBoundingClientRect(); vw = r.width; vh = r.height; dpr = Math.min(2, devicePixelRatio || 1); for (const c of [map, over]) { c.width = vw * dpr; c.height = vh * dpr; } fit(); dirty = true; }
function fit() { view.k = clamp(view.k, Math.max(vw / W, vh / 1150), 90); view.x = clamp(view.x, vw / 2 / view.k, W - vw / 2 / view.k); view.y = clamp(view.y, Math.min(500, vh / 2 / view.k - 40), 1100 - vh / 2 / view.k); }
function focus(o) { // ölkənin əsas hissəsinə
  if (!ready) return; const q = (S ? E.SC : E.scenario(NY)).pol[o], c = shp[S ? E.capOf(o) : q.cap], L = q.pr.filter(p => Math.hypot(shp[p].c[0] - c.c[0], shp[p].c[1] - c.c[1]) < 130); let b = [1e9, 1e9, -1e9, -1e9]; for (const p of L) { const s = shp[p].b; b = [Math.min(b[0], s[0]), Math.min(b[1], s[1]), Math.max(b[2], s[2]), Math.max(b[3], s[3])]; }
  view.x = (b[0] + b[2]) / 2; view.y = (b[1] + b[3]) / 2; view.k = clamp(Math.min(vw / (b[2] - b[0]), vh / (b[3] - b[1])) * .5, 1, 15); fit(); dirty = true;
}
const SX = x => (x - view.x) * view.k + vw / 2, SY = y => (y - view.y) * view.k + vh / 2;
/* xəritə ekrandan bir az böyük yaddaş şəklinə çəkilir. Sürüşdürəndə və böyüdəndə hazır şəkil tərpənir, barmaq dayananda dəqiq çəkilir */
const MG = 1.3; let bv = null, mvAt = -1e9, mov = false, ptAt = 0, sig0 = '';
const moved = () => { mov = true; mvAt = performance.now(); };
const covers = () => { if (!bv || bv.vw !== vw || bv.vh !== vh) return false; const x = vw / 2 / view.k, y = vh / 2 / view.k, X2 = bv.w / 2 / bv.k, Y2 = bv.h / 2 / bv.k; return Math.abs(view.x - bv.x) + x <= X2 + .01 && Math.abs(view.y - bv.y) + y <= Y2 + .01; };
function blit() { if (!bv) return; const s = view.k / bv.k, x = ((bv.x - view.x) * view.k + vw / 2 - bv.w * s / 2) * dpr, y = ((bv.y - view.y) * view.k + vh / 2 - bv.h * s / 2) * dpr; mapX.setTransform(1, 0, 0, 1, 0, 0); if (!covers()) { mapX.fillStyle = '#3b4c53'; mapX.fillRect(0, 0, map.width, map.height); } if (s === 1) mapX.drawImage(buf, Math.round(x), Math.round(y)); else mapX.drawImage(buf, x, y, buf.width * s, buf.height * s); }
function drawMap() {
  if (!vw || !ready) return; const a = vw, b = vh, w = Math.ceil(vw * MG * dpr), h = Math.ceil(vh * MG * dpr); if (buf.width !== w || buf.height !== h) { buf.width = w; buf.height = h; } vw = w / dpr; vh = h / dpr; try { paint(); } finally { bv = { x: view.x, y: view.y, k: view.k, w: vw, h: vh, vw: a, vh: b }; vw = a; vh = b; } ptAt = performance.now(); mov = false; if (S) sig0 = mapSig(); blit();
}
function mapStep(t) { // hər kadrda: yalnız lazım olanda çək
  const g = performance.now() - mvAt < 170; if (g && bv && (covers() || performance.now() - ptAt < 260)) { if (mov) { mov = false; blit(); } return; }
  if (!g && !dirty && bv && !mov && bv.k === view.k && covers()) return; if (dirty || !bv || bv.k !== view.k || !covers()) { dirty = false; drawMap(); } else if (mov) { mov = false; blit(); }
}
// xəritədə görünən hər şeyin imzası: həftə keçəndə dəyişməyibsə, xəritə yenidən çəkilmir
const mapSig = () => labels.map(l => color(l.o)).join('') + '|' + Object.keys(S.hits || {}).filter(p => hitOn(p)).map(p => p + ':' + S.hits[p].n).join() + '|' + JSON.stringify([S.site, S.sn, S.nm, S.tw && E.twnInfo()?.n]) + (view.k > 7 || safOn() ? S.week : '');
function paint() {
  if (ownDirty) rebuild(); const lo = view.k < 2.6, PT = lo ? 'low' : 'path', BP = lo ? bpathL : bpath;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#3b4c53'; cx.fillRect(0, 0, buf.width, buf.height);
  const k = view.k * dpr; cx.setTransform(k, 0, 0, k, (vw / 2 - view.x * view.k) * dpr, (vh / 2 - view.y * view.k) * dpr); cx.lineJoin = 'round';
  cx.strokeStyle = '#56686d'; cx.lineWidth = 7 / view.k; cx.stroke(lo ? coastL : coast);
  const vis = []; shp.forEach((s, i) => { if (SX(s.b[2]) > 0 && SX(s.b[0]) < vw && SY(s.b[3]) > 0 && SY(s.b[1]) < vh) vis.push(i); });
  const cc = {}; for (const i of vis) { const o = own(i); cx.fillStyle = cc[o] ??= color(o); cx.fill(shp[i][PT]); }
  if (safOn()) for (const i of vis) if (own(i) === S.me) { cx.fillStyle = safC(E.safety(i).v); cx.fill(shp[i].path); }
  if (S && !safOn()) for (const i of vis) if (hitOn(i)) craters(i); // uzaqdan vurulan yerlər
  if (!S && mode && regP >= 0 && tab === 'new') { if (mode === 2) twnDraw(regP, [twS], '#f3e3b4', '#ffb21e'); else { cx.fillStyle = '#ffd97a'; cx.fill(shp[regP].path); } }
  { const w = S && !safOn() && E.twnInfo(); if (w) twnDraw(w.p, w.ix, color(E.SC.pol[S.me].par ?? S.me), '#d8392b'); } // qəsəbə: rayonun yalnız sizdə olan hissəsi qırmızıdır
  if (view.k > 3) { cx.strokeStyle = '#5d4d2b55'; cx.lineWidth = .8 / view.k; for (const i of vis) cx.stroke(shp[i].path); }
  const front = i => S && (own(i) === S.me || E.warWith(own(i), S.me)); // öz və düşmən vilayətləri həmişə parça-parça görünür
  if (S && view.k > 1.3) { cx.lineWidth = (view.k > 3 ? 1.4 : .8) / view.k; for (const i of vis) if (front(i)) { cx.strokeStyle = own(i) === S.me ? '#6d130c' : '#aeb6bd'; cx.stroke(shp[i][PT]); } }
  cx.strokeStyle = '#4a3b1e'; cx.lineWidth = (view.k > 3 ? 1.8 : .9) / view.k; cx.stroke(BP);
  if (S && E.myWars().length) { cx.strokeStyle = '#ffd98a'; cx.lineWidth = 2 / view.k; cx.setLineDash([6 / view.k, 4 / view.k]); for (const i of vis) if (E.warWith(own(i), S.me) && E.P(i)[8].some(j => own(j) === S.me)) cx.stroke(shp[i].path); cx.setLineDash([]); }
  if (sel >= 0) {
    cx.strokeStyle = '#fff'; cx.lineWidth = 3 / view.k;
    if (S && tab === 'prov' && pv === 'land') { const o = own(sel), h = new Path2D(); arcs.forEach((a, k) => { const u = arcO[k]; if (u.length && u.some(i => own(i) === o) && !(u.length > 1 && own(u[0]) === own(u[1]))) a.forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); }); cx.stroke(h); if (shp[sel].dot) cx.stroke(shp[sel].path); } // bütün ölkə
    else cx.stroke(shp[sel].path);
  }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.textAlign = 'center'; cx.textBaseline = 'middle'; const box = [], pol = (S ? E.SC : E.scenario(NY)).pol;
  const put = (t, x, y, fs, c, w) => { if (x < -50 || x > vw + 50 || y < -20 || y > vh + 20) return; cx.font = `700 ${fs}px "Fira Sans Extra Condensed","Arial Narrow",sans-serif`; const tw = cx.measureText(t).width / 2 + 3; if (tw * 2 > w || box.some(b => Math.abs(b[0] - x) < b[2] + tw && Math.abs(b[1] - y) < (b[3] + fs) / 2)) return; box.push([x, y, tw, fs]); const l = c === '#d8392b' || c === '#3f454c'; cx.lineWidth = 3; cx.strokeStyle = l ? '#0007' : '#fff8'; cx.strokeText(t, x, y); cx.fillStyle = l ? '#fff' : '#2c2414'; cx.fillText(t, x, y); };
  for (const l of labels) { const w = Math.sqrt(l.A) * .055 * view.k; if (w > 24 && !(S?.reg && l.o === S.me && view.k > 4)) put(S ? E.nm(l.o) : pol[l.o].name, SX(l.x), SY(l.y), clamp(w / 7, 14, 30), color(l.o), w * 2.2); }
  if (S && view.k > 5) for (const i of vis) if (own(i) === S.me && S.site[i]?.seh) { const s = shp[i]; if ((s.b[2] - s.b[0]) * view.k >= 34) put('★ ' + S.sn[i], SX((s.b[0] + s.b[2]) / 2), SY((s.b[1] + s.b[3]) / 2) - 34, 14, color(S.me), 200); } // yeni şəhərlər
  if (view.k > 4) for (const i of vis) { if (view.k <= 7 && !front(i)) continue; const s = shp[i], w = (s.b[2] - s.b[0]) * view.k; if (w > (front(i) ? 30 : 46)) put(E.P(i)[0], SX((s.b[0] + s.b[2]) / 2), SY((s.b[1] + s.b[3]) / 2), 14, color(own(i)), w * (front(i) ? 2 : 1.5)); }
  if (S && view.k > 5) for (const i of vis) if (own(i) === S.me && S.site[i]) { const s = shp[i], X = SX((s.b[0] + s.b[2]) / 2), K = Object.keys(S.site[i]), Y = SY((s.b[1] + s.b[3]) / 2) - 19; if ((s.b[2] - s.b[0]) * view.k < 34) continue; K.forEach((k, n) => siteIcon(cx, k, X + (n - (K.length - 1) / 2) * 15, Y)); }
  if (S && view.k > 7) for (const i of vis) if (own(i) !== S.me && E.warWith(own(i), S.me)) { const s = shp[i]; if ((s.b[2] - s.b[0]) * view.k > 46 && (s.b[3] - s.b[1]) * view.k > 40) put(num(E.garrisonOf(i).men), SX((s.b[0] + s.b[2]) / 2), SY((s.b[1] + s.b[3]) / 2) + 17, 14, color(own(i)), 200); } // düşmən qarnizonları
}
/* rayonun içi: 5 qəsəbə. 0 mərkəz, 1 şimal, 2 cənub, 3 şərq, 4 qərb; hər nöqtəyə yaxın yer onun sahəsidir */
const twP = {}, twnPt = p => (twnCells(p), twP[p]), twC = {}; function twnCells(p) {
  if (twC[p]) return twC[p]; const [x0, y0, x1, y1] = shp[p].b, L = crPts(p).map(q => [q[0], q[1]]), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = (x1 - x0) / 3, h = (y1 - y0) / 3, C = [], pick = (x, y) => { let b = null, d = 1e9; for (const q of L) if (!C.includes(q)) { const e = Math.hypot(q[0] - x, q[1] - y); if (e < d) { d = e; b = q; } } C.push(b || [x, y]); };
  pick(mx, my); pick(mx, my - h); pick(mx, my + h); pick(mx + w, my); pick(mx - w, my);
  C.forEach((c, i) => { const t = E.townOf(p, i); if (t?.length > 2) C[i] = [X(t[1]), Y(t[2])]; }); twP[p] = C; // qəsəbə öz real yerində görünür
  return twC[p] = C.map((c, i) => { let P = [[x0 - 1, y0 - 1], [x1 + 1, y0 - 1], [x1 + 1, y1 + 1], [x0 - 1, y1 + 1]]; C.forEach((d, j) => { if (j === i) return; const a = d[0] - c[0], b = d[1] - c[1], k = (d[0] ** 2 + d[1] ** 2 - c[0] ** 2 - c[1] ** 2) / 2, f = q => a * q[0] + b * q[1] - k, R = []; P.forEach((q, n) => { const z = P[(n + 1) % P.length], u = f(q), v = f(z); if (u <= 0) R.push(q); if (u * v < 0) { const t = u / (u - v); R.push([q[0] + (z[0] - q[0]) * t, q[1] + (z[1] - q[1]) * t]); } }); P = R; }); return P; });
}
function twnDraw(p, own, bg, fg) { cx.save(); cx.fillStyle = bg; cx.fill(shp[p].path); cx.clip(shp[p].path); twnCells(p).forEach((P, i) => { if (P.length < 3) return; cx.beginPath(); P.forEach((q, n) => n ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); if (own.includes(i)) { cx.fillStyle = fg; cx.fill(); } cx.strokeStyle = '#4a3b1e90'; cx.lineWidth = .9 / view.k; cx.stroke(); }); cx.restore(); }
function siteIcon(c, k, x, y) { // xəritədə tikili nişanları
  c.save(); c.translate(x, y); c.fillStyle = '#1c1a16'; c.fillRect(-7, -7, 14, 14); c.fillStyle = '#ffe2a0'; c.strokeStyle = '#ffe2a0'; c.lineWidth = 1.6; c.beginPath();
  if (k === 'baz') { c.moveTo(-5, -1); c.lineTo(0, -5); c.lineTo(5, -1); c.fill(); c.fillRect(-4, 0, 2, 5); c.fillRect(2, 0, 2, 5); } else if (k === 'far') { for (const q of [-3, 0, 3]) { c.moveTo(q, 5); c.lineTo(q, -4); } c.moveTo(-5, 1); c.lineTo(5, 1); c.stroke(); } else if (k === 'med') { c.moveTo(-5, 5); c.lineTo(0, -5); c.lineTo(5, 5); c.fill(); } else if (k === 'zav') { c.fillRect(-5, 0, 10, 5); c.fillRect(-4, -5, 2.5, 5); c.fillRect(1, -3, 2.5, 3); } else if (k === 'lim') { c.arc(0, 0, 4.5, 0, 3.14); c.moveTo(0, -5); c.lineTo(0, 5); c.stroke(); } else { c.fillRect(-5, -1, 3, 6); c.fillRect(-1.5, -5, 3, 10); c.fillRect(2, 0, 3, 5); }
  c.restore();
}
function badge(c, x, y, t) { c.font = '700 14px "Fira Sans Extra Condensed","Arial Narrow",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(t).width / 2 + 7; c.fillStyle = '#1c1a16'; c.fillRect(x - w - 1, y - 11, w * 2 + 2, 22); c.fillStyle = '#e4d3a6'; c.fillRect(x - w, y - 10, w * 2, 20); c.fillStyle = '#1c1a16'; c.fillText(t, x, y + 1); }
function drawArmies(t) { // rayonlardakı və yoldakı qoşun
  const at = p => { const s = shp[p < 0 ? E.capOf(S.me) : p], b = s.b; return view.k > 7 ? [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2] : s.c; }, bx = [];
  for (const [p, u] of Object.entries(S.st).sort((a, b) => b[1].men - a[1].men)) { const c = at(+p), x = SX(c[0]), y = SY(c[1]) + (view.k > 7 ? 20 : 0); if (bx.some(b => Math.abs(b[0] - x) < 58 && Math.abs(b[1] - y) < 22)) continue; bx.push([x, y]); badge(ox, x, y, u.men >= 1 ? num(u.men) : nf(sumEq(u)) + ' eq.'); }
  for (const cp of E.caps()) { const q = shp[cp].b, c = [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], x = SX(c[0]), y = SY(c[1]); ox.font = `700 ${(view.k > 3 ? 20 : 15) - (cp === E.capOf(S.me) ? 0 : 4)}px sans-serif`; ox.textAlign = 'center'; ox.lineWidth = 3; ox.strokeStyle = '#3d0a05'; ox.fillStyle = '#ffe08a'; { const d = view.k > 3 ? 16 : 11; ox.strokeText('★', x, y - d); ox.fillText('★', x, y - d); } }
  for (const o of S.mv) { const a = at(o.f), b = at(o.t), x1 = SX(a[0]), y1 = SY(a[1]), x2 = SX(b[0]), y2 = SY(b[1]), k = clamp((o.T - o.w + (spd ? Math.min(1, (t - last) * spd / 1200) : 0)) / o.T, 0, 1); ox.strokeStyle = '#1c1a16'; ox.lineWidth = 3; ox.setLineDash([4, 6]); ox.beginPath(); ox.moveTo(x1, y1); ox.lineTo(x2, y2); ox.stroke(); ox.setLineDash([]); badge(ox, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, num(o.men || sumEq(o)) + ' →'); }
}
/* uzaqdan zərbə: xəritədə uçan raket və partlayış */
let sht = []; const shoot = (from, p, n, plane, foe) => { if (!still) { hitW[p] = performance.now() + 1250; setTimeout(() => dirty = true, 1290); } for (let i = 0; i < Math.min(9, n); i++) sht.push({ a: from, b: p, t: performance.now() + i * 170, r: i * 2.4, pl: plane, foe }); Snd.play('whistle'); setTimeout(() => { for (let i = 0; i < 3; i++) Snd.play('boom', .8, i * .2); }, still ? 0 : 1250); };
function shots(t) {
  sht = sht.filter(s => t < s.t + 2100); for (const s of sht) {
    const u = (t - s.t) / 1300; if (u < 0) continue; const a = shp[s.a].c, b = shp[s.b].c, x1 = SX(a[0]), y1 = SY(a[1]), x2 = SX(b[0]) + Math.cos(s.r) * s.r * .9, y2 = SY(b[1]) + Math.sin(s.r) * s.r * .9, hg = s.pl ? 14 : Math.min(150, 30 + Math.hypot(x2 - x1, y2 - y1) * .35), at = q => [x1 + (x2 - x1) * q, y1 + (y2 - y1) * q - Math.sin(q * Math.PI) * hg];
    if (u < 1 && !still) { const [x, y] = at(u), [bx, by] = at(Math.max(0, u - .18)); ox.strokeStyle = s.foe ? '#ffb39a' : '#fff3cf'; ox.lineWidth = 3; ox.beginPath(); ox.moveTo(bx, by); ox.lineTo(x, y); ox.stroke(); if (s.pl) { ox.save(); ox.translate(x, y); ox.rotate(Math.atan2(y - by, x - bx)); Battle.G[E.year() < 1955 ? 'plane' : 'jet'](ox, 9, s.foe ? '#2f6fa8' : '#d8392b', { t: t / 1000, i: 0, mv: 1, y: E.year() }); ox.restore(); } else { ox.fillStyle = '#fff'; ox.beginPath(); ox.arc(x, y, 4, 0, 7); ox.fill(); } }
    else { const v = Math.min(1, still ? .5 : (u - 1) / .6), r = 6 + v * 20; ox.globalAlpha = 1 - v; ox.fillStyle = '#ff8a2c'; ox.beginPath(); ox.arc(x2, y2, r, 0, 7); ox.fill(); ox.fillStyle = '#fff1b8'; ox.beginPath(); ox.arc(x2, y2, r * .5, 0, 7); ox.fill(); ox.globalAlpha = 1; }
  }
}
let bq = null; const TGT = { men: ['Troops', 'Cuts the troops in the province and makes the next attack easier'], val: ['Military equipment', 'Destroys enemy tanks, guns and planes'], ind: ['Factories', 'The enemy army and its equipment grow more slowly'] };
const bombIn = o => { const L = E.provs(o).filter(p => !E.bombNo(p)); return L.length ? L.map(p => [p, E.garrisonOf(p).men * (1 - .5 * (S.bm?.[p] || 0))]).sort((a, b) => b[1] - a[1]).map(x => x[0]) : []; };
const bombR = () => { const x = E.bombPlan(bq.p, bq.eq), n = Object.values(bq.eq).reduce((a, b) => a + b, 0); if (!n) return '<p>Choose the number of weapons.</p>'; const L = Object.entries(x.lost).filter(([, v]) => v >= .5).map(([k, v]) => `${TYPES[k].name} ${nf(Math.round(v))}`).join(', '); const H = E.bombHit(x, bq.tg); return `<p><b>The enemy will lose about:</b> ${PL(num(Math.max(1, H.men)), 'troops')}, ${nf(H.val * 100, 1)}% of its equipment, ${usd(H.cash)} from its treasury, ${nf(H.ind * 100, 1)}% of its army growth. The defence of the province weakens by ${nf(x.soft * (bq.tg === 'ind' ? 30 : 100))}%.</p><small>Enemy air defence stops ${nf(x.stop * 100)}% of the strike.${L ? ` It costs you: ${L}.` : ''}</small>`; };
function bombD() {
  const p = bq.p, o = S.own[p], K = E.bombKit(p), L = bombIn(o).slice(0, 40); if (!L.includes(p)) L.unshift(p);
  dialog(`<h2>Long-range strike: ${esc(E.P(p)[0])}</h2><p class="dim">${esc(E.nm(o))}. You send no troops, only missiles, bombs and drones. One strike a week.</p><label class="f">Province to strike<select id="bmp">${L.map(q => `<option value="${q}" ${q === p ? 'selected' : ''}>${esc(E.P(q)[0])}, ${PL(num(E.garrisonOf(q).men), 'troops')}</option>`).join('')}</select></label><div><b>Target</b><div class="row">${Object.entries(TGT).map(([k, v]) => btn('bmt', v[0], k, 'gr' + (bq.tg === k ? ' on' : ''))).join('')}</div><small>${TGT[bq.tg][1]}.</small></div>
  ${K.map(x => x.ok ? `<div class="mvq"><span>${TYPES[x.k].name} <small>(have: ${nf(x.n)}${x.one ? ', single use' : ', returns'})</small></span><input type="range" data-bm="${x.k}" min="0" max="${x.n}" value="${bq.eq[x.k] || 0}" aria-label="${TYPES[x.k].name}"><input type="number" data-bm="${x.k}" min="0" max="${x.n}" value="${bq.eq[x.k] || 0}" inputmode="numeric" aria-label="${TYPES[x.k].name}, number"></div>` : `<small>${TYPES[x.k].name}: range ${nf(x.km)} km, does not reach.</small>`).join('')}<div id="bmr" aria-live="polite">${bombR()}</div><div class="row foot">${btn('close', 'Back')}${btn('bmg', 'Strike', '', 'go gr')}</div>`);
}
document.addEventListener('input', e => { const k = e.target.dataset?.bm; if (!k || !bq) return; const n = clamp(Math.floor(+e.target.value || 0), 0, +e.target.max); bq.eq[k] = n; for (const i of document.querySelectorAll(`[data-bm="${k}"]`)) if (i !== e.target) i.value = n; $('bmr').innerHTML = bombR(); });
document.addEventListener('change', e => { if (e.target.id === 'bmp' && bq) act.bmo(e.target.value); });
const bombAll = p => Object.fromEntries(E.bombKit(p).filter(x => x.ok).map(x => [x.k, x.one ? Math.ceil(x.n / 2) : x.n])), hasP = eq => Object.keys(eq).some(k => TYPES[k].air && TYPES[k].cat !== 'uav');
const bombB = o => { if (E.year() < 1805) return ''; const L = bombIn(o), any = E.provs(o)[0], no = L.length ? '' : E.provs(o).map(E.bombNo).find(x => x) || 'Out of range'; return btn('bmo', 'Strike from afar (missile, bomb)', L[0] ?? any, '', no); };
// itkilər: hər silah ayrıca sayılır
const eqTx = o => Object.entries(o || {}).filter(([, n]) => n >= 1).sort((a, b) => b[1] * TYPES[b[0]].price - a[1] * TYPES[a[0]].price).map(([k, n]) => [TYPES[k].name, nf(n)]);
const hitRows = h => [...(h.men ? [['Troops', num(h.men)]] : []), ...eqTx(h.eq), ...(h.cash > 0 ? [['Money', usd(h.cash)]] : []), ...(h.ind > 0 ? [['Factories: army growth', `−${nf(h.ind * 100, 1)}%`]] : [])];
const hitLine = h => hitRows(h).map(([a, b]) => `${a} ${b}`).join(', ') || 'no serious losses';
const ago = w => w ? `${PL(w, 'weeks')} ago` : 'this week';
const hitB = p => { const h = S.hits?.[p]; if (!h) return ''; const R = hitRows(h), O = eqTx(h.own); return `<div class="hitb"><h3>${h.me ? 'You struck this place from afar' : `${esc(E.nm(h.o))} struck this place from afar`}</h3><small>${PL(h.n, 'strikes')}, the last one ${ago(S.week - h.w)}. ${h.me ? 'The enemy lost' : 'You lost'}:</small>${R.length ? tbl(R.map(([a, b]) => [a, `<span class="${h.me ? 'good' : 'bad'}">${b}</span>`])) : '<small>No serious losses.</small>'}${O.length ? `<small>Weapons you used: ${O.map(([a, b]) => `${a} ${b}`).join(', ')}.</small>` : ''}</div>`; };
function bombRes(r) { // zərbənin tam hesabatı
  const R = hitRows({ men: r.men, eq: r.eqL, ind: r.ind, cash: r.cash }), O = eqTx(r.lost), back = Object.entries(r.eq).filter(([k, n]) => n > (r.lost[k] || 0)).map(([k, n]) => `${TYPES[k].name} ${nf(n - (r.lost[k] || 0))}`).join(', ');
  dialog(`<h2>${esc(E.P(r.p)[0])} was hit</h2><p class="dim">${esc(E.nm(r.o))}. Enemy air defence stopped ${nf(r.stop * 100)}% of the strike.</p><div><h3>The enemy lost</h3>${tbl([...(R.length ? R : [['Serious losses', 'none']]), ['Defence of the province', `−${nf(r.bm * 100)}%`]].map(([a, b]) => [a, `<span class="good">${b}</span>`]))}</div><div><h3>You used</h3>${O.length ? tbl(O.map(([a, b]) => [a, `<span class="bad">${b}</span>`])) : '<small>No losses.</small>'}${back ? `<small>Returned: ${back}.</small>` : ''}</div>${r.of ? `<p class="good">${esc(E.nm(r.o))} offers tribute for peace.</p>` : ''}<div class="row foot">${btn('htg2', 'View province', r.p)}${btn('bmc', 'Continue', '', 'go gr')}</div>`);
}
function hitT() {
  const L = Object.entries(S.hits || {}).sort((a, b) => b[1].w - a[1].w); if (!L.length) return ''; const sm = me => { const t = { men: 0, eq: {}, cash: 0, ind: 0 }; for (const [, h] of L) if (h.me === me) { t.men += h.men; t.cash += h.cash; for (const k in h.eq) t.eq[k] = (t.eq[k] || 0) + h.eq[k]; } return t; }, a = sm(1), b = sm(0);
  return `<div id="hits"><h3><i class="hc"></i>Places hit from afar</h3>${L.some(x => x[1].me) ? `<p><b>Total enemy losses:</b> ${hitLine(a)}.</p>` : ''}${L.some(x => !x[1].me) ? `<p><b>Your total losses:</b> <span class="bad">${hitLine(b)}</span>.</p>` : ''}${L.slice(0, 10).map(([p, h]) => `<div class="item"><div><h3>${esc(E.P(+p)[0])}</h3><small>${h.me ? 'You struck' : `${esc(E.nm(h.o))} struck`}, ${ago(S.week - h.w)}. ${h.me ? 'The enemy lost' : 'You lost'}: ${hitLine(h)}</small></div>${btn('htg', 'Show', p)}</div>`).join('')}<small>Strikes of the last 26 weeks. Craters stay on the map for 16 weeks.</small></div>`;
}
function bombShow() { const s = S.sh; if (s && s.w === S.week && !s.z) { s.z = 1; shoot(s.from, s.p, 3, 0, 1); setTimeout(() => S && toast(`${E.P(s.p)[0]} was hit from afar! ${s.men === undefined ? '' : `Your losses: ${hitLine(s)}. Your defence stopped ${nf(s.stop * 100)}% of the strike${s.dep ? '. Your equipment base is here' : ''}`}`, 1), still ? 0 : 1300); } }

function drawOver(t) {
  ox.setTransform(dpr, 0, 0, dpr, 0, 0); ox.clearRect(0, 0, vw, vh); if (!S || !ready) return;
  for (const w of S.wars) { const a = shp[E.capOf(w.a)].c, b = shp[E.capOf(w.d)].c, my = w.a === S.me || w.d === S.me, x1 = SX(a[0]), y1 = SY(a[1]), x2 = SX(b[0]), y2 = SY(b[1]), mx = (x1 + x2) / 2 - (y2 - y1) * .16, mY = (y1 + y2) / 2 + (x2 - x1) * .16; ox.lineWidth = my ? 4 : 2; ox.strokeStyle = my ? '#fff3cf' : '#7a3322'; ox.setLineDash([12, 8]); ox.lineDashOffset = still ? 0 : -t / 40; ox.beginPath(); ox.moveTo(x1, y1); ox.quadraticCurveTo(mx, mY, x2, y2); ox.stroke(); ox.setLineDash([]); if (my) { const u = still ? .5 : t / 7000 % 1, q = 1 - u; ox.save(); ox.translate(q * q * x1 + 2 * u * q * mx + u * u * x2, q * q * y1 + 2 * u * q * mY + u * u * y2); ox.scale(x2 < x1 ? -1 : 1, 1); Battle.G[E.year() > 1916 ? 'tank' : 'cav'](ox, 13, '#d8392b', { t: t / 1000, i: 0, mv: 1, y: E.year() }); ox.restore(); } }
  ox.setLineDash([]); drawArmies(t);
  for (const p of E.rebs()) { const c = shp[p].c, x = SX(c[0]), y = SY(c[1]), a = E.rebSt(p).arm; ox.strokeStyle = a ? '#ff8a2c' : '#ffd84a'; ox.lineWidth = 3; ox.beginPath(); ox.arc(x, y, 11 + (still ? 0 : Math.sin(t / 260 + p) * 3), 0, 7); ox.stroke(); ox.fillStyle = ox.strokeStyle; ox.fillRect(x - 1.5, y - 7, 3, 8); ox.fillRect(x - 1.5, y + 3, 3, 3); }
  shots(t);
  { const q = shp[E.depot()].b, x = SX((q[0] + q[2]) / 2), y = SY((q[1] + q[3]) / 2) - (E.caps().includes(E.depot()) ? 36 : 12); if (view.k > 3 || safOn()) badge(ox, x, y, 'Equipment'); }
  if (S.ev && !holdOn()) { const c = shp[S.ev.p].c, r = 14 + (still ? 0 : Math.sin(t / 200) * 5); ox.strokeStyle = '#ff5a43'; ox.lineWidth = 4; ox.beginPath(); ox.arc(SX(c[0]), SY(c[1]), r, 0, 7); ox.stroke(); }
}
{ const pts = new Map(); let mv = 0, pinch = 0;
  map.addEventListener('pointerdown', e => { map.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) mv = 0; });
  map.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; } else { view.x -= dx / view.k; view.y -= dy / view.k; fit(); moved(); } });
  const up = e => { const h = pts.delete(e.pointerId); pinch = 0; if (h && e.type === 'pointerup' && mv < (e.pointerType === 'mouse' ? 8 : 16)) tap(e); if (pts.size) mv = 99; }; map.addEventListener('pointerup', up); map.addEventListener('pointercancel', up);
  map.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY / 500), e.clientX, e.clientY); }, { passive: false }); }
function zoom(f, px, py) { const r = st.getBoundingClientRect(), x = (px ?? r.left + vw / 2) - r.left - vw / 2, y = (py ?? r.top + vh / 2) - r.top - vh / 2, k = view.k; view.k *= f; fit(); view.x += x / k - x / view.k; view.y += y / k - y / view.k; fit(); moved(); }
// böyük xəritə: telefonda panel gizlənir. Açıq bölməyə təkrar toxunanda da işləyir
$('zoom').insertAdjacentHTML('beforeend', '<button data-a="big" id="zbig" aria-pressed="false" aria-label="Make the map bigger or smaller">⤢</button>');
const setBig = v => { document.body.classList.toggle('big', v); $('zbig').textContent = v ? '⤡' : '⤢'; $('zbig').setAttribute('aria-pressed', v); };
$('zin').onclick = () => zoom(1.6); $('zout').onclick = () => zoom(1 / 1.6); $('zme').onclick = () => focus(S ? S.me : pick);
function tap(e) {
  if (!ready) return; const r = map.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, x = (px - vw / 2) / view.k + view.x, y = (py - vh / 2) / view.k + view.y; let hit = -1;
  cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < shp.length; i++) { const b = shp[i].b; if (x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && cx.isPointInPath(shp[i].path, x, y)) { hit = i; break; } } cx.restore();
  if (hit < 0) { let bd = 14; shp.forEach((s, i) => { if ((s.b[2] - s.b[0]) * view.k < 18) { const d = Math.hypot(SX(s.c[0]) - px, SY(s.c[1]) - py); if (d < bd) { bd = d; hit = i; } } }); }
  if (hit < 0) return; if (pk && S && mvd) { if (S.own[hit] !== S.me) return toast('Tap one of your own provinces', 1); pk = ''; mvd.t = hit; render(1); return moveD(); } sel = hit; if (S) { tab = 'prov'; pv = own(hit) === S.me || E.warWith(S.me, own(hit)) ? 'prov' : 'land'; } else { pick = own(hit); regP = hit; tab = 'new'; ownDirty = true; } dirty = true; render(1);
}

/* ---------- yaddaş ---------- */
const persist = cloud => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { } if (cloud && Net.cloud()) cloudSave(); };
let ct = 0, cbusy = 0, cok = 0;
function merge(c) { // başqa cihazın yaddaşını birləşdir: hər kampaniyanın ən yenisi qalır
  if (!c || !Array.isArray(c.slots)) return 0; let n = 0; Object.assign(store.del, c.del || {}); store.xp = Math.max(store.xp, +c.xp || 0); store.wins = Math.max(store.wins, +c.wins || 0); store.el = clamp(Math.max(+store.el || 1, +c.el || 1), 1, 99); store.nick ||= String(c.nick || '').slice(0, 20); for (const k in c) if (/^h[a-z]{3}[AB]$/.test(k)) store[k] = 1;
  for (const s of c.slots) { if (s?.v !== 2 || store.del[s.id]) continue; const i = store.slots.findIndex(x => x.id === s.id); if (i < 0) { store.slots.push(s); n++; } else if (s.at > store.slots[i].at + 6e4 && !(S && store.cur === s.id)) { store.slots[i] = s; n++; } }
  store.slots = store.slots.filter(s => !store.del[s.id]); return n;
}
async function cloudSave() { if (!cok || cbusy || Date.now() - ct < 15000) return; cbusy = 1; ct = Date.now(); try { merge(await Net.read()); await Net.write(store); } catch { } cbusy = 0; }
function save(cloud) { if (S) { S.at = Date.now(); const d = E.pack(); d.id = store.cur; d.pwr = +E.power(S.me).toPrecision(3); d.own = E.provs(S.me).length; const i = store.slots.findIndex(s => s.id === store.cur); if (i < 0) store.slots.unshift(d); else store.slots[i] = d; } persist(cloud); }
async function cloudLoad(k = 0) {
  try { const n = merge(await Net.read()); cok = 1; if (n) { if (!S) render(1); toast('Your campaigns from another device were loaded too'); } persist(1); } catch { if (k < 5) setTimeout(() => cloudLoad(k + 1), 4000 * (k + 1)); }
}
function open(id) {
  const d = store.slots.find(s => s.id === id); if (!d) return; S = E.load(d); store.cur = id; tab = 'me'; sel = -1; spd = spd0 = 0; spdL = [1, 4].includes(store.sp) ? store.sp : spdL; dmSeen = ''; ownDirty = dirty = true; const r = E.offline(Date.now() - d.at); save(); size(); focus(S.me); render(1);
  if (r) dialog(`<h2>${PL(r.w, 'weeks')} passed while you were away</h2>${tbl([['Budget', `<span class="${r.cash < 0 ? 'bad' : 'good'}">${r.cash < 0 ? '' : '+'}${usd(r.cash)}</span>`], ['Soldiers', '+' + num(r.men)], ...r.eq.map(([k, n]) => [TYPES[k].name, '+' + nf(n)])])}<p class="dim">While you are away the computer does not attack. If online players attack, your army defends itself. For more growth set up steady production in “Troops” and “Equipment”.</p>${btn('close', 'Continue', '', 'go')}`);
  else if (S.ev && !holdOn()) raid();
}
function migrate() { // birinci versiyanın saxlanmış oyunu
  try { const o = JSON.parse(localStorage.getItem('taley-1')); if (!o || o.v !== 1 || o.over === 'lost') return; const sc = E.scenario(2026), id = c => sc.pol.findIndex(q => q.iso === c), me = id(o.me); if (me < 0) return; S = E.start(2026, me); const n = o.n[o.me], m = S.m; m.cash = n.cash; m.men = Math.max(300, Math.round(n.P)); S.week = o.week; S.won = o.won || 0; for (const [a, b] of [['t', 'tk3'], ['d', 'uav'], ['a', 'jet'], ['s', 'sam']]) if (n.u[a]) (m.inv[b] ??= { n: 0, d: 0 }).n += Math.round(n.u[a]); for (const [a, b] of [['ind', 'sen'], ['bar', 'kaz'], ['aka', 'aka'], ['hos', 'hos'], ['def', 'qal']]) m.bl[b] = n.bl[a]; for (const c in o.owner) if (o.owner[c] === o.me && c !== o.me) { const i = id(c); if (i >= 0) { for (const p of sc.pol[i].pr) { S.own[p] = me; S.integ[p] = o.integ[c] || .5; } S.p[i].alive = 0; S.p[i].men = 0; } } store.cur = 'k' + Date.now(); save(); localStorage.setItem('taley-1-old', localStorage.getItem('taley-1')); localStorage.removeItem('taley-1'); E.close(); S = null; } catch { E.close(); S = null; }
}

/* ---------- köməkçilər ---------- */
const offT = () => { for (const p of [...$('toasts').children]) if (/offers/.test(p.textContent)) p.remove(); }; // cavab veriləndə təklif xəbəri də gedir
function toast(t, err) { const p = document.createElement('p'); p.textContent = t; if (err) { p.className = 'err'; Snd.play('err'); } $('toasts').append(p); while ($('toasts').children.length > (innerWidth < 600 ? 1 : 3)) $('toasts').firstChild.remove(); setTimeout(() => p.remove(), 4500); }
const did = (e, ok) => { if (e) toast(e, 1); else { if (ok) toast(ok); save(); } render(); };
E.log = (t, big) => { if (big && S && !(holdOn() && (quiet || /(is|are) attacking|will attack/.test(t)))) toast(t); }; // avtomatik müdafiədə hücum xəbərləri ekrana çıxmır, «Müharibə» bölməsində qalır
/* vaxt gedəndə açılan hər pəncərədə də Dur düyməsi var: bağlayanda oyun qaçmasın */
const holdT = () => { const v = spd || spd0; return `<span>${v ? `After closing, time will run at ${v}×` : 'Time is stopped'}</span><button data-a="hold" class="${v ? '' : 'stop'}">${v ? '❚❚ Stop' : '▶ Go'}</button>`; };
const canHold = () => S && S.over !== 'lost' && (spd || spd0) && ($('fight').hidden || (FB?.mode === 'war' && FB.done));
let autoAt = -1e9, grace = 0; // pəncərə özü açılanda toxunuş səhvən onun düyməsinə düşməsin
function dialog(h) { if ($('modal').hidden) $('toasts').innerHTML = ''; $('modal').innerHTML = `<div role="dialog" aria-modal="true">${canHold() ? `<div id="hold">${holdT()}</div>` : ''}${h}</div>`; $('modal').hidden = false; const d = $('modal').firstChild; d.tabIndex = -1; d.focus({ preventScroll: true }); d.scrollTop = 0; }
const closeD = () => { $('modal').hidden = true; };
const date = () => { const y = E.year(), d = new Date(2001, 0, 1 + S.week % 52 * 7); return `${d.getDate()} ${MON[d.getMonth()]} ${ys(y)}`; };
const rankL = () => S.p.map((t, i) => [i, E.power(i)]).filter(x => S.p[x[0]].alive).sort((a, b) => b[1] - a[1]);
const rel = r => r >= 60 ? 'friend' : r >= 10 ? 'good' : r > -20 ? 'neutral' : 'enemy';

const weakest = o => E.provs(o).filter(p => !E.canAttack(p)).map(p => [p, strength(E.garrisonOf(p))]).sort((a, b) => a[1] - b[1])[0];
/* ---------- qoşun göndərmək ---------- */
let mvd = null, pk = '';
const pnm = p => p < 0 ? 'Reserve army' : E.P(p)[0], sumEq = u => Object.values(u.eq).reduce((a, b) => a + b, 0), brief = u => `${PL(num(u.men), 'troops')}${sumEq(u) ? `, ${nf(sumEq(u))} equipment` : ''}`;
function moveD() {
  const M = mvd, src = E.pool(M.f), mine = E.provs(S.me).map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')), T = M.f === M.t ? null : E.moveTime(M.f, M.t); M.men = clamp(Math.floor(M.men || 0), 0, src.men); for (const k in M.eq) if (!src.eq[k]) delete M.eq[k]; else M.eq[k] = clamp(Math.floor(M.eq[k] || 0), 0, src.eq[k]);
  const opt = (L, v) => L.map(([p, n]) => `<option value="${p}" ${p === v ? 'selected' : ''}>${esc(n)}</option>`).join(''), q = (id, n, max, v) => `<div class="mvq"><span>${n} <small>(have: ${nf(max)})</small></span><input type="range" data-mv="${id}" min="0" max="${max}" value="${v}" aria-label="${n}"><input type="number" data-mv="${id}" min="0" max="${max}" value="${v}" inputmode="numeric" aria-label="${n}, number"></div>`;
  const from = [[-1, `Reserve army (${num(E.pool(-1).men)})`], ...mine.filter(([p]) => S.st[p]).map(([p, n]) => [p, `${n} (${num(S.st[p].men)})`])]; if (!from.some(x => x[0] === M.f)) from.push([M.f, pnm(M.f)]);
  dialog(`<h2>Send troops</h2><div class="two"><label>From<select id="mvf">${opt(from, M.f)}</select></label><label>To<select id="mvt">${opt([[-1, 'Reserve army'], ...mine], M.t)}</select></label></div>
  <div class="row">${btn('mpick', 'Choose the place on the map', '', 'gr')}</div><p>${T ? `Distance ${nf(T.km)} km, the trip takes ${PL(T.w, 'weeks')}.` : 'Start and destination must differ.'}</p>
  <div class="row four">${btn('mall', '0%', 0)}${btn('mall', '25%', 25)}${btn('mall', '50%', 50)}${btn('mall', 'All', 100)}</div>
  <div>${q('men', 'Troops', src.men, M.men)}${Object.keys(src.eq).map(k => q(k, TYPES[k].name, src.eq[k], M.eq[k] || 0)).join('')}</div>
  <div class="row foot">${btn('msend', 'Send', '', 'go gr', !T)}${btn('close', 'Cancel')}</div>`);
}
const stationed = p => { const u = S.st[p], c = S.mv.filter(o => o.t === p); return `<div><h3>Troops stationed here</h3>${u ? armyT({ men: u.men, eq: u.eq }) : '<p class="dim">No troops. If attacked, your whole army can come to help.</p>'}${c.map(o => `<p class="dim">On the way: ${brief(o)}, ${PL(o.w, 'weeks')}</p>`).join('')}</div><div class="row">${btn('mto', 'Send troops here', p, 'go gr')}${u ? btn('mfrom', 'Send from here', p, 'gr') : ''}</div>`; };
const deployT = () => `<div><h3>Army positions</h3><small>The reserve army goes anywhere to attack and to help. You can call district troops to any battle too. A district with troops has an advantage in defence.</small>${[-1, ...Object.keys(S.st).map(Number).sort((a, b) => S.st[b].men - S.st[a].men)].map(p => `<div class="item"><div><h3>${esc(pnm(p))}</h3><small>${brief(E.pool(p))}</small></div>${btn('mfrom', 'Send', p)}</div>`).join('')}${S.mv.map(o => `<div class="item"><div><h3>${esc(pnm(o.f))} → ${esc(pnm(o.t))}</h3><small>${brief(o)}</small></div><b>${PL(o.w, 'weeks')}</b></div>`).join('')}</div>`;
let ivA = 25;
const FDT = { ordu: e => `Combat quality +${nf(12 * e, 1)}%, morale +${nf(6 * e, 1)}`, ins: e => `Population growth +${nf(1.3 * e, 1)}% a year, volunteers +${nf(30 * e)}%`, teh: e => `Economic growth +${nf(1.2 * e, 1)}% a year, new troops +${nf(6 * e, 1)}% quality`, iqt: e => `Tax, tourism and building income +${nf(18 * e, 1)}%`, yer: e => `Conquered places adapt ${PL(nf(1 + 2 * e, 1), 'times')} faster, garrison −${nf(40 * e)}%` };
/* dünyada nə baş verir: gedən müharibələr, ittifaqlar, son xəbərlər */
let nwO = 0; const NWR = /war has started|joined the war|formed an alliance|left (the|its) alliance|made peace|started paying|surrendered|offers you an alliance|struck back|takes revenge|attacked together|refused to pay|stopped paying|mobilisation/;
const newsT = () => { const O = S.wars.filter(w => w.a !== S.me && w.d !== S.me), A = S.ap, V = Object.entries(S.av), N = S.news.filter(x => NWR.test(x[1])).slice(0, nwO ? 20 : 4), nm = o => esc(E.nm(o)); return `<div id="nwt"><h3>What is happening in the world</h3>${O.length ? `<p><b>At war:</b> ${O.slice(0, nwO ? 20 : 5).map(w => `${nm(w.a)} – ${nm(w.d)}`).join(', ')}${!nwO && O.length > 5 ? ` and ${O.length - 5} more` : ''}</p>` : '<p>No other countries are at war right now.</p>'}${A.length ? `<p><b>New alliances:</b> ${A.slice().reverse().slice(0, nwO ? 24 : 5).map(x => `${nm(x[0])} + ${nm(x[1])}`).join(', ')}${!nwO && A.length > 5 ? ` and ${A.length - 5} more` : ''}</p>` : ''}${V.length ? `<p><b>Paying tribute:</b> ${V.slice().reverse().slice(0, nwO ? 24 : 5).map(([v, a]) => `${nm(+v)} → ${nm(a)}`).join(', ')}${!nwO && V.length > 5 ? ` and ${V.length - 5} more` : ''}</p>` : ''}${N.length ? tbl(N.map(x => [esc(x[1]), `<small>Week ${x[0]}</small>`])) : ''}${btn('nwo', nwO ? 'Show less' : 'Show all')}</div>`; };
const ivC = () => Math.max(0, S.m.cash) * ivA / 100, gpR = () => { const c = ivC(), g = c > 0 ? E.gdpGain(E.gdpTo(), c) : 0; return `If you invest ${usd(c)}, GDP grows by +${usd(g)} a year`; };
const fundT = () => { const m = S.m, c = ivC(), L = Object.keys(E.FD), au = [...L, 'udm'].reduce((s, k) => s + (m.iv?.[k] || 0), 0), to = E.gdpTo(), Q = E.provs(S.me).map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')), gt = to >= 0 ? E.giB(to) : 0;
  return `<div id="fund"><h3>Invest money</h3><small>Choose the amount, then where it goes. The “Every week” button sets aside part of your income${au ? ` (now ${au}% in total)` : ''}.</small><div class="mvq"><span>Amount: <b id="ivl">${usd(c)}</b> <small>(of the treasury: <span id="ivp">${ivA}</span>%)</small></span><input type="range" id="ivr" min="1" max="100" value="${ivA}" aria-label="Share of the treasury"></div><div class="row four">${[5, 10, 25, 50].map(p => btn('iva', p + '%', p, ivA === p ? 'on' : '')).join('')}</div>
  <div class="buy" id="gdpi"><div class="item"><div><h3>GDP: ${usd(E.gdp())}</h3><small id="gpr">${gpR()}</small></div>${btn('gdi', `Invest ${usd(c)}`, '', 'go', c <= 0 ? 'The treasury is empty' : 0)}</div><label class="f">Where to invest<select id="gpp"><option value="-1">Whole country</option>${Q.map(([p, n]) => `<option value="${p}" ${p === to ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label><small>This growth is permanent and raises taxes too.${gt > .004 ? ` ${esc(E.P(to)[0])} has grown by +${nf(gt * 100)}% so far.` : ''} The more you put in one place, the less it helps.</small>${btn('ivw', `${m.iv?.udm || 0}% of income every week`, 'udm', m.iv?.udm ? 'on' : '')}</div>
  <h3>Other fields</h3><small>Their effect fades with time, so they need steady money.</small>
  ${L.map(k => { const e = E.fdE(k), full = e > .97; return `<div class="buy"><div class="item"><div><h3>${E.FD[k]}: ${nf(e * 100)}%</h3><small>${e < .005 ? `When full: ${FDT[k](1)}` : `Now: ${FDT[k](e)}`}</small></div>${btn('inv', full ? 'Full' : `Invest ${usd(c)}`, k, 'go', full ? 'This field is full: invest in another one' : c <= 0 ? 'The treasury is empty' : 0)}</div><div class="bar"><i style="width:${e * 100}%"></i></div>${btn('ivw', `${m.iv?.[k] || 0}% of income every week`, k, m.iv?.[k] ? 'on' : '')}</div>`; }).join('')}</div>`; };
const capT = p => { // paytaxtlar: əsas və əlavə
  const c = E.capOrd(), L = E.caps(), main = E.capOf(S.me), a = E.capAdds().find(o => o.cp === p), nx = E.capAddCost(), full = L.length + E.capAdds().length >= E.CAPN;
  const st = c?.cp === p ? `The capital is moving here, ${PL(c.w, 'weeks')} left` : a ? `Becoming a capital, ${PL(a.w, 'weeks')} left` : '';
  return `<div class="buy"><h3>Capitals: ${L.length} / ${E.CAPN}</h3><small>★ ${L.map(x => esc(E.P(x)[0]) + (x === main && L.length > 1 ? ' (main)' : '')).join(', ')}</small>${L.includes(p) ? `<p class="good">${p === main ? 'This is your main capital' : 'This is your capital'}: income is 10% higher, +2 trenches in defence, reserve troops set out from here.</p>${btn('ct', 'Enter the city', p, 'go')}${p === main ? '' : `<div class="row">${btn('capm', 'Make it the main capital', p, 'gr')}${btn('capd', 'Remove capital status', p, 'gr')}</div>`}` : st ? `<p>${st}</p>` : `<small>A capital raises the province's income by 10%, gives +2 trenches in defence, and reserve troops set out from the nearest capital. If the main capital falls, another one replaces it. Takes 4 weeks.</small><div class="row">${btn('capa', `Make this a capital too<br><small>${usd(nx)}</small>`, p, 'go gr', full ? `You can have at most ${PL(E.CAPN, 'capitals')}: remove one first` : S.m.cash < nx)}${btn('mcap', `Move the capital here<br><small>${usd(E.capCost())}</small>`, p, 'gr', c ? 'The capital is already being moved' : S.m.cash < E.capCost())}</div>`}</div>`; };
const pactB = o => { const x = E.pactInfo(o); if (x.no) return btn('pact', 'Alliance', o, '', 1); return `<div class="row">${btn('pact', x.cost ? `Alliance, ${usd(x.cost)}` : 'Form alliance', o, 'go', S.m.cash < x.cost)}${x.cost ? btn('env', x.env ? `Envoy: ${PL(x.env, 'weeks')}` : `Envoy, free, ${PL(x.w, 'weeks')}`, o, x.env ? 'on' : '', x.env ? `The envoy is on the way, ${PL(x.env, 'weeks')} left` : 0) : ''}</div>`; };
const pactS = o => { const x = E.pactInfo(o); return x.no || (x.cost ? 'Offer at once with a gift, or free of charge by envoy' : 'You can offer an alliance for free') + `. Chance of a yes: ${nf(x.yes * 100)}%` + (x.rs.length ? `. Affected by: ${x.rs.join(', ')}` : ''); };
const allyT = () => { // müttəfiqlər və ittifaqa uyğun ölkələr
  const L = rankL().filter(([o]) => o !== S.me && !E.vas(o) && E.allied(o, S.me)), foes = E.foesOf(S.me), near = new Set([S.me, ...foes].flatMap(o => E.neighbors(o))), C = rankL().filter(([o, p]) => o !== S.me && near.has(o) && !E.allied(o, S.me) && !foes.includes(o) && p > E.power(S.me) * .1).map(([o, p]) => [o, p, E.pactInfo(o)]).filter(x => !x[2].no).sort((a, b) => (a[2].cost <= S.m.cash ? 0 : 1) - (b[2].cost <= S.m.cash ? 0 : 1) || b[1] - a[1]).slice(0, 5);
  return `<div><h3>Allies</h3><small>An ally fights beside you in attack and defence. Pay for an alliance at once, or send an envoy and get it for free. For another country tap it on the map.</small>${L.slice(0, 6).map(([o, p]) => `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Power ${pw(p)}, your ally</small></div>${btn('see', 'View', o)}</div>`).join('')}${L.length > 6 ? `<small>You have ${L.length - 6} more allies.</small>` : ''}${(S.lf || []).filter(x => E.leftBy(x.o)).slice(0, 3).map(x => `<div class="item"><div><h3 class="bad">${esc(E.nm(x.o))} left you</h3><small>${ago(S.week - x.w)}: ${esc(x.why)}</small></div>${btn('see', 'View', x.o)}</div>`).join('')}<small>An ally can suddenly leave. Trade and good relations keep it; war with a strong enemy and aggressive policy push it away.</small>${C.map(([o, p]) => `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Power ${pw(p)}. ${pactS(o)}</small></div></div>${pactB(o)}`).join('') || (L.length ? '' : '<p>No country nearby is ready for an alliance.</p>')}</div>`; };
const vasRow = v => { const d = E.vasDrift(v); return `<div class="buy"><div class="item"><div><h3>${esc(E.nm(v.o))}</h3><small>+${usd(E.vasPay(v))} a week. Loyalty ${nf(v.l)}%, <span class="${d < 0 ? 'bad' : 'good'}">${d < 0 ? 'falling' : 'rising'}</span>${v.l < 15 ? '. <span class="bad">It may revolt!</span>' : ''}</small></div>${btn('vfree', 'Set free', v.o)}</div><div class="row">${['Light', 'Medium', 'Heavy'].map((t, i) => btn('vrate', `${t} ${nf(E.RATE[i] * 100)}%`, v.o + ' ' + i, 'gr' + (v.r === E.RATE[i] ? ' on' : ''))).join('')}</div>${btn('aid', `Aid, ${usd(E.aidCost(v.o))}: loyalty +15%`, v.o, '', S.m.cash < E.aidCost(v.o))}</div>`; };
const vasT = () => { // xərac verənlər və bağlana bilənlər
  const V = S.vas.filter(v => E.vas(v.o)), C = E.neighbors(S.me).filter(o => !E.warWith(o, S.me)).map(o => [o, E.vasInfo(o)]).filter(x => !x[1].no).sort((a, b) => b[1].pay - a[1].pay).slice(0, 5);
  return `${S.lord ? `<div class="buy"><h3>You pay tribute to ${esc(E.nm(S.lord.o))}</h3><small>${usd(E.budget().lp)} a week. It leaves your land alone. If your money stays negative for 4 weeks, it will attack.</small>${lordB()}</div>` : ''}<div style="display:grid;gap:10px"><h3>Countries paying you tribute</h3><small>Weak neighbours pay out of fear, beaten enemies pay for peace. They help you in battle and do not attack you. If the tribute is heavy, loyalty drops and they revolt.</small>${V.map(vasRow).join('')}${C.map(([o, x]) => `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Power ${pw(E.power(o))}. Will pay +${usd(x.pay)} a week</small></div>${btn('vas', 'Demand tribute', o, 'go')}</div>`).join('') || (V.length ? '' : '<p>Your neighbours do not agree to pay yet: their power must be below 40% of yours.</p>')}</div>`; };
const tblH = r => r.map(([h, t]) => `<div><h3>${h}</h3><p>${t}</p></div>`).join('');
/* ---------- ölkənin ordusu ---------- */
const catSum = (a, c) => Object.entries(a.eq).reduce((s, [k, n]) => TYPES[k].cat === c ? s + n : s, 0);
function armyT(a, b) { // b verilsə, yanında sizin ordunuz
  const row = (n, x, y, c = '') => `<tr class="${c}"><td>${n}<td>${x}${b ? `<td>${y}` : ''}`, hd = b ? '<tr><th><th>Them<th>You' : '', C = Object.keys(CATS).filter(c => c !== 'inf' && (catSum(a, c) || (b && catSum(b, c)))), K = [...new Set([...Object.keys(a.eq), ...(b ? Object.keys(b.eq) : [])])].sort((x, y) => Object.keys(CATS).indexOf(TYPES[x].cat) - Object.keys(CATS).indexOf(TYPES[y].cat));
  return `<table class="${b ? 'cmp' : ''}">${hd}${row('Troops', num(a.men), b && num(b.men))}${C.map(c => row(CATS[c], nf(catSum(a, c)), b && nf(catSum(b, c)))).join('')}</table>${K.length ? `<details id="dty"><summary>Each type separately</summary><table class="${b ? 'cmp' : ''}">${hd}${K.map(k => row(TYPES[k].name, nf(a.eq[k]), b && nf(b.eq[k]))).join('')}</table></details>` : ''}`;
}
// axtarış: ə/e, ş/s, ı/i kimi fərqlərə baxmır
const fold = s => String(s).toLocaleLowerCase('az').normalize('NFD').replace(/[\u0300-\u036f'’‘`ʻ]/g, '').replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/đ/g, 'd');
function provHits(q) { const L = []; for (let i = 0; i < S.own.length; i++) { const n = fold(E.P(i)[0]), a = n.startsWith(q) ? 0 : n.split(/[\s-]/).some(w => w.startsWith(q)) ? 1 : n.includes(q) ? 2 : -1; if (a >= 0) L.push([a, S.own[i] === S.me ? 0 : 1, E.P(i)[0], i]); } return L.sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2].localeCompare(y[2], 'az')); }
const provT = q => { const L = provHits(q); return `<h3>Provinces${L.length ? `: ${L.length}` : ''}</h3>` + L.slice(0, 30).map(([, , n, i]) => `<button data-a="seep" data-v="${i}" class="${S.own[i] === S.me ? 'me' : ''}"><span>${esc(n)}<br><small>${esc(E.nm(S.own[i]))}</small></span><b>${num(E.popP(i))}</b></button>`).join('') + (L.length > 30 ? '<small>Type more precisely, more than 30 provinces were found.</small>' : L.length ? '' : '<p>No such province.</p>'); };
function wlist() {
  const q = fold(wq.trim()), A = rankL().map(([o, p]) => { if (ws === 'pw') return [o, p]; const a = E.army(o); return [o, ws === 'men' ? a.men : catSum(a, ws)]; }).sort((a, b) => b[1] - a[1]).map((x, i) => [...x, i]), L = A.filter(x => q ? fold(E.nm(x[0])).includes(q) : wall || x[2] < 30 || x[0] === S.me);
  return (q && L.length ? '<h3>Countries</h3>' : '') + (q ? L.slice(0, 15) : L).map(([o, v, i]) => `<button data-a="see" data-v="${o}" class="${o === S.me ? 'me' : ''}"><span>${i + 1}. ${esc(E.nm(o))}</span><b>${ws === 'pw' ? pw(v) : num(v)}</b></button>`).join('') + (q ? provT(q) : '') + (!q && !wall && A.length > 30 ? btn('wall', `Show all ${PL(A.length, 'countries')}`) : '');
}
const rels = o => { const w = E.warWith(S.me, o), t = S.p[o], al = E.allied(o, S.me);
  return `<div><h3>Relations: ${rel(t.rel)} (${nf(t.rel)})</h3>${E.treaty(o, S.me) ? `<p class="dim">Treaty: ${E.treaty(o, S.me)}</p>` : ''}<div class="bar"><i style="width:${(t.rel + 100) / 2}%"></i></div></div>
    ${E.leftBy(o) ? `<p class="bad">Left the alliance with you${(x => x ? `: ${esc(x.why)}` : '')((S.lf || []).find(x => x.o === o))}.</p>` : ''}${E.vas(o) ? vasRow(E.vas(o)) : w ? '' : `<div class="row">${btn('aid', `Aid, ${usd(E.aidCost(o))}`, o, '', S.m.cash < E.aidCost(o))}${btn('trade', S.trade.includes(o) ? 'Stop trade' : 'Start trade', o, S.trade.includes(o) ? 'on' : '')}${S.pacts.includes(o) ? btn('pact', 'Break alliance', o) : al ? '' : pactB(o)}</div>${al ? '' : `<small>Alliance: ${pactS(o)}.</small>`}${al ? '' : (() => { const x = E.vasInfo(o); return `<div class="row">${btn('vas', `Demand tribute, +${usd(x.pay)} a week`, o, '', !!x.no)}</div>${x.no ? `<small>Tribute: ${x.no}.</small>` : ''}`; })()}<small>Aid raises relations by 18. Trade needs relations of 10. An ally sends troops to your battles but can suddenly leave. Trade and good relations make that less likely.</small>`}`; };
/* müharibə elan etmək: ölkə səhifəsində, «Müharibə» bölməsində və vilayətdə */
const warB = o => { const no = E.warNo(o); return E.warWith(S.me, o) ? '' : btn('wdc', 'Declare war', o, 'war', no) + (no ? `<small>${no}.</small>` : ''); };
let wdq = '';
const wdL = () => { const q = fold(wdq.trim()), nb = new Set(E.neighbors(S.me)), L = S.p.map((t, i) => i).filter(i => i !== S.me && S.p[i].alive && !E.warWith(S.me, i) && (q ? fold(E.nm(i)).includes(q) : nb.has(i))).sort((a, b) => (nb.has(b) - nb.has(a)) || E.power(a) - E.power(b)).slice(0, 8); return L.map(o => { const no = E.warNo(o), [t, c] = odds(E.power(S.me) / Math.max(.01, E.power(o))); return `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Power ${pw(E.power(o))}${nb.has(o) ? ', neighbour' : ''}. ${no ? no : `<span class="${c}">${t.split(',')[0]}</span>`}</small></div>${btn('wdc', 'Declare', o, no ? '' : 'go', no)}</div>`; }).join('') || `<small>${q ? 'No such country found.' : 'You have no neighbours left. Search for a distant country by name.'}</small>`; };
const wdT = o => `<details id="wdt"${o ? ' open' : ''}><summary>Declare war</summary><input type="text" id="wdq" placeholder="Search country" aria-label="Search for a country to declare war on" autocomplete="off" value="${esc(wdq)}"><div id="wdl">${wdL()}</div></details>`;
document.addEventListener('input', e => { if (e.target.id === 'wdq' && S) { wdq = e.target.value; $('wdl').innerHTML = wdL(); } });
// təslim olan ölkədən götürülənlər
const spL = (s, n = 99) => { const Q = Object.entries(s.eq).map(([k, [a, d]]) => [TYPES[k].name, a + d]).sort((a, b) => b[1] - a[1]); return Q.slice(0, n).map(([k, v]) => `${k} ${nf(v)}`).join(', ') + (Q.length > n ? ` and ${Q.length - n} more types` : '') || 'no equipment left'; };
const spT = s => `<div class="quest"><h3>The army and treasury of ${esc(E.nm(s.o))} are yours</h3><span>Troops: ${num(s.men)}<br>Treasury: ${usd(s.cash)}<br>Equipment: ${spL(s)}. A quarter is damaged and can be repaired.</span></div>`;
const spP = o => { const s = E.spoilOf(o), n = Object.values(s.eq).reduce((a, x) => a + x[0] + x[1], 0); return `<p>If you defeat it completely, its treasury (${usd(s.cash)}) and surviving army become yours. It now has ${PL(num(s.men), 'troops')} and ${num(n)} equipment.</p>`; };
function wdD(o) {
  if (spd) spd0 = spd; spd = 0; const [t, c] = odds(E.power(S.me) / Math.max(.01, E.power(o))), H = E.aides(o).map(h => esc(E.nm(h.o))), F = S.p.map((x, i) => i).filter(i => i !== o && i !== S.me && S.p[i].alive && E.allied(i, o)).sort((a, b) => E.power(b) - E.power(a)).slice(0, 4).map(i => esc(E.nm(i))), near = E.provs(o).some(p => !E.canAttack(p));
  dialog(`<h2>Declare war on ${esc(E.nm(o))}?</h2><div class="duel"><div><span class="big">${pw(E.power(S.me))}</span><br><small>you</small></div><small>total power</small><div><span class="big">${pw(E.power(o))}</span><br><small>${esc(E.nm(o))}</small></div></div><b class="${c}">${t.split(',')[0]}</b>${F.length ? `<p class="bad">Its allies: ${F.join(', ')}.</p>` : ''}${H.length ? `<p class="good">Will help you: ${H.join(', ')}.</p>` : ''}<p>${near ? 'The war starts at once, then you can attack any province you like.' : 'You have no border with this country: you need ships to attack, but missiles can reach it.'} It can attack you too. Your aggression will rise by 10 and relations with other countries will get worse.</p>${spP(o)}<div class="row">${btn('wdy', 'Declare war', o, 'war gr')}${btn('bmc', 'I changed my mind', '', 'gr')}</div>`);
}
// verdiyiniz xəracı ləğv etmək: pulla, güclə və ya müharibə ilə
const lordB = () => btn('lst', 'Cancel tribute', '', 'go');
// qəsəbə ilə başlayanda: rayonun qalan qəsəbələrini birləşdirmək
const twnT = () => { const x = E.twnInfo(); return x ? `<div class="buy" id="twn"><h3>${x.n}/5 settlements of the ${esc(E.P(x.p)[0])} district are yours</h3><div class="bar"><i style="width:${x.n * 20}%"></i></div><small>You have: ${x.have.map(esc).join(', ')}. Take the next settlement with troops and money, or wait: settlements also join by themselves over time. Each one adds income and people.</small>${btn('twt', `Take ${esc(x.next)}, ${usd(x.cost)}`, '', 'go', x.no)}${x.no ? `<small>${x.no}.</small>` : ''}</div>` : ''; };
const lordT = () => S.lord ? `<div class="buy" id="lrd"><h3>You pay tribute to ${esc(E.nm(S.lord.o))}</h3><small>${usd(E.budget().lp)} a week. You can cancel it at any time.</small>${lordB()}</div>` : '';
function lordD() {
  if (!S.lord) return; if (spd) spd0 = spd; spd = 0; const o = S.lord.o, n = esc(E.nm(o)), free = E.lordFree(), c = E.lordCost(), [t, k] = odds(E.power(S.me) / Math.max(.01, E.power(o)));
  dialog(`<h2>Cancel the tribute?</h2><p>You pay ${usd(E.budget().lp)} a week to ${n}.</p><div class="duel"><div><span class="big">${pw(E.power(S.me))}</span><br><small>you</small></div><small>total power</small><div><span class="big">${pw(E.power(o))}</span><br><small>${n}</small></div></div><b class="${k}">${t.split(',')[0]}</b>${free ? `<p class="good">You are stronger: ${n} will not dare to fight. You become independent for free and without war.</p>` : `<p>If you pay ${usd(c)} once, you part in peace and it will not attack for 40 weeks. If you cancel without paying, war starts.</p>${S.m.cash < c ? `<p class="bad">You are ${usd(c - Math.max(0, S.m.cash))} short of the payment.</p>` : ''}`}<div class="row">${free ? btn('lsy', 'Cancel', '', 'go gr') : btn('lsb', 'Buy freedom', '', 'go gr', S.m.cash < c) + btn('lsy', 'Cancel and go to war', '', 'war gr')}${btn('bmc', 'Keep paying', '', 'gr')}</div>`);
}
// ölkənin öz müttəfiqləri və xərac əlaqələri
const ties = o => { const n = L => L.map(i => esc(E.nm(i))).join(', '), A = E.alliesOf(o), V = E.vasOf(o), l = S.av[o]; return [A.length ? `Its allies: ${n(A)}` : '', l !== undefined ? `Pays tribute to ${n([l])}` : '', V.length ? `Paying it tribute: ${n(V)}` : ''].filter(Boolean).map(x => `<small>${x}.</small>`).join('<br>'); };
function land(o) {
  const q = E.SC.pol[o], me = o === S.me, a = E.army(o), L = rankL(), r = L.findIndex(x => x[0] === o) + 1, w = E.warWith(S.me, o), k = me ? null : weakest(o), W = S.wars.filter(w => w.a === o || w.d === o).map(w => esc(E.nm(w.a === o ? w.d : w.a))), n = E.nukes(o), [t, c] = odds(E.power(S.me) / Math.max(.01, E.power(o)));
  return `<div><h2>${esc(E.nm(o))}</h2><p class="dim">Number ${r} by power, ${PL(E.provs(o).length, 'provinces')}${W.length ? `. At war with: ${W.join(', ')}` : ''}</p>${me ? '' : ties(o)}</div>${E.isLord(o) ? lordT() : ''}
    ${me ? '' : `<div class="duel"><div><span class="big">${pw(E.power(o))}</span><br><small>${esc(q.name)}</small></div><small>total power</small><div><span class="big">${pw(E.power(S.me))}</span><br><small>you</small></div></div><b class="${c}">${t.split(',')[0].replace('The enemy', 'This country is')}</b>${S.p[o].up && (S.p[o].up[0] >= 1 || S.p[o].up[1] > 0) ? `<small>It raises +${PL(num(Math.max(0, S.p[o].up[0])), 'troops')} a week, its military budget grows by ${usd(Math.max(0, S.p[o].up[1]))}.</small>` : ''}`}
    <div><h3>Army</h3>${armyT(a, me ? null : E.army(S.me))}</div>
    ${tbl([['Combat quality', `${nf(a.q * 100)}%${me ? '' : `, you have ${nf(E.quality() * 100)}%`}`], ['Morale', nf(a.mor) + '%'], ...(n ? [['Nuclear warheads', nf(n)]] : []), ['Population', num(a.pop)], ['GDP', usd(a.gdp)]])}
    ${me ? '' : `<small>${E.SC.mod ? 'Troop numbers and military spending start from real statistics.' : 'Troop numbers of this period are estimates.'} Equipment numbers are worked out from military spending, not an exact list.</small>
    ${k ? btn('attack', `${w ? 'Attack' : 'Declare war'}: ${esc(E.P(k[0])[0])}`, k[0], 'go') : `<small>You cannot attack this country now: ${E.allied(o, S.me) ? 'it is your ally' : 'you have no border or ships cannot reach it'}.</small>`}${warB(o)}${rels(o)}`}`;
}
const SITEI = { baz: 'comes from trade', far: 'comes from selling food', med: 'comes from selling ore and stone', zav: 'comes from making goods', lim: 'comes from sea trade', seh: 'province GDP +10%, troops +15%' };
document.addEventListener('input', e => { if (e.target.id !== 'ivr' || !S) return; ivA = clamp(+e.target.value || 1, 1, 100); const u = usd(ivC()); $('ivl').textContent = u; $('ivp').textContent = ivA; $('gpr').textContent = gpR(); for (const b of $('fund').querySelectorAll('[data-a=gdi],[data-a=inv]')) if (b.textContent.startsWith('Invest')) b.textContent = 'Invest ' + u; for (const b of $('fund').querySelectorAll('[data-a=iva]')) b.classList.toggle('on', +b.dataset.v === ivA); });
document.addEventListener('change', e => { if (e.target.id === 'gpp' && S) { S.m.gp = +e.target.value; save(); render(); } });
let dn0 = ''; document.addEventListener('input', e => { if (e.target.id === 'dn0') dn0 = e.target.value; }); document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'dni') act.dns(); });
let cityN = ''; document.addEventListener('input', e => { if (e.target.id === 'cn') cityN = e.target.value; });
const siteBtn = (p, k) => { const no = E.siteNo(p, k), o = E.siteOrd(p, k); return btn('site', o ? `${PL(o.w, 'weeks')}` : E.siteLv(p, k) >= 3 ? 'Full' : usd(E.siteCost(p, k)), `${p} ${k}`, '', !!no || S.m.cash < E.siteCost(p, k)); };
const sitesT = p => `<div><h3>Buildings</h3>${E.sitesFor(p).map(k => { const l = E.siteLv(p, k); return `<div class="item"><div><h3>${k === 'seh' && S.sn[p] ? esc(S.sn[p]) + ' city' : E.siteName(k)}${l ? `, level ${l} / 3` : ''}</h3><small>+${usd(E.siteInc(p, k))} a week, ${SITEI[k]}</small></div>${siteBtn(p, k)}</div>${k === 'seh' && !S.sn[p] ? `<label class="f">Name of the new city<input id="cn" maxlength="24" value="${esc(cityN)}" placeholder="New ${esc(E.P(p)[0])}"></label>` : ''}`; }).join('')}</div>`;
const bestT = () => { const O = S.m.ord.filter(o => o.s), L = E.siteBest(4); return `<div><h2>Places that earn money</h2><small>Markets, farms, mines, factories and ports pay every week. To found a new city, tap your own province on the map.</small>${O.length ? `<p class="dim">Building: ${O.map(o => `${esc(E.P(o.p)[0])}, ${o.s === 'seh' ? 'new city' : E.siteName(o.s).toLocaleLowerCase('az')} (${PL(o.w, 'weeks')})`).join('; ')}</p>` : ''}${L.map(x => `<div class="item"><div><h3>${esc(E.P(x.p)[0])}: ${E.siteName(x.k)}</h3><small>+${usd(x.i)} a week</small></div>${siteBtn(x.p, x.k)}</div>`).join('')}${L.length ? btn('sbulk', 'Build the best ones with half of the money', '', 'go', S.m.cash * .5 < Math.min(...L.map(x => x.c))) : O.length ? '' : '<p>Everything is built.</p>'}</div>`; };
const act_help = `<h2>How to play</h2>${tblH([['Guide', 'The strip on the screen tells the next step. “Show” lights up the button you need, “Claim” moves rewards and collected money to the treasury.'], ['Looking at a country', 'Tap any country on the map: its army is shown next to yours.'], ['Money', 'In “Country” build markets, farms, mines and factories, make trade deals and invite tourists. Victories bring loot too.'], ['Army', 'In “Troops” hire mercenaries or recruit your own people. In “Equipment” produce it or buy it from another country.'], ['Starting with a district', 'In a new campaign choose “District” or “Settlement”. If you are defeated, you can go on in the same world with one district.'], ['Sending troops', 'Tap your own district and press “Send troops here”, then type the number of troops and equipment. There you can also move the capital or have up to 6 capitals at once.'], ['Attack', 'Choose a target in “War”. In battle press “Attack” or “Flank”. In the middle of a battle you can negotiate with “Deal”.'], ['Ally', 'Form an alliance with one button in “War”: the ally comes to battle with its own troops.'], ['Tribute', 'Make a weak neighbour or a beaten enemy pay tribute: it pays every week and helps in battle. If its loyalty drops, it revolts. A strong neighbour can demand tribute from you too: if you pay, it leaves you alone; if not, it tries to conquer you.'], ['Defence', 'Neighbours can attack too. Trade and alliances prevent it. Build fortifications on the border. When the enemy comes, dig trenches and protect the flag.'], ['Victory', 'Gather 50% of the world\'s military power. When the enemy weakens, demand land for peace in “War”.']])}<div class="row">${btn('close', 'Got it', '', 'go')}</div>`;

/* ---------- ekranlar ---------- */
function head() {
  $('leg').hidden = !S; if (S) { const f = E.myWars().length, al = S.p.some((t, i) => i !== S.me && t.alive && (S.pacts.includes(i) || (E.treaty(i, S.me) && E.allied(i, S.me)))); $('leg').innerHTML = safOn() ? ['#3f9d5a|Safe', '#e3b93b|Medium', '#b3372a|Dangerous'].map(x => `<span><i style="background:${x.split('|')[0]}"></i>${x.split('|')[1]}</span>`).join('') : [['#d8392b', 'You'], ...(Object.keys(S.hits || {}).some(p => S.week - S.hits[p].w <= 16) ? [[HITC, 'Hit']] : []), ...(al ? [['#74b3a2', 'Ally']] : []), ...(S.vas.length ? [['#c98fb8', 'Pays tribute']] : []), ...(S.lord ? [['#7d5ba6', 'Takes tribute']] : []), ...(f ? [['#3f454c', 'The enemy']] : [])].map(([c, n]) => `<span><i style="background:${c === HITC ? 'radial-gradient(circle,#050505 42%,#c9a878 46% 58%,transparent 62%)' : c}"></i>${n}</span>`).join(''); }
  if (!S) { $('top').innerHTML = `<h1>Map of Fate</h1><span class="dim hideS">Choose a year and a country, raise an army, take provinces</span>`; return; }
  const m = S.m, b = E.budget();
  $('top').innerHTML = `<h1>${esc(E.nm(S.me))}<small class="dt">${date()}</small></h1><div class="st"><b class="${m.cash < 0 ? 'bad' : ''}">${usd(m.cash)}</b><span class="${b.net < 0 ? 'bad' : ''}">${b.net < 0 ? '' : '+'}${usd(b.net)} / week</span></div><div class="st"><b>${num(m.men)}</b><span>soldiers</span></div><div class="st"><b>${pw(E.power(S.me))}</b><span>power</span></div><div class="st hideS"><b>${nf(m.mor)}%</b><span>morale</span></div><div class="st dts"><b>${date()}</b><span>${PL(E.provs(S.me).length, 'provinces')}</span></div>`;
}
/* ---------- bələdçi: tapşırıqlar, mükafatlar, növbəti addım ---------- */
const won = () => E.provs(S.me).filter(p => E.SC.own[p] !== S.me).length;
// [ad, şərt, izah, bölmə, göstəriləcək element]
const QU = [['Start a building', () => S.m.ord.some(o => o.b || o.s) || Object.keys(S.site).length || Object.values(S.m.bl).some(x => x), 'A market or farm brings money every week', 'me', '[data-a=sbulk],[data-a=site]'],
  ['Recruit troops', () => S.m.ord.some(o => o.m) || S.m.coh.length, 'Choose the province and age, then recruit', 'men', '[data-a=recruit]'],
  ['Produce equipment', () => S.m.ord.some(o => o.k), 'Strong equipment lowers losses in battle', 'eq', '[data-a=eq]'],
  ['Set up steady production', () => Object.values(S.m.auto).some(x => x), 'Equipment is made even while you are away', 'eq', '[data-a=auto]'],
  ['Start a tourism campaign', () => S.m.ad, 'Income rises for 12 weeks', 'me', '[data-a=advert]'],
  ['Take your first province', () => won(), 'Pick a weak neighbour and attack', 'war', '[data-a=attack]'],
  ['Defeat a country', () => S.won, 'Take its capital and provinces', 'war', '[data-a=attack]'],
  ['Form an alliance with a country', () => S.pacts.length, 'An ally sends troops to battle', 'war', '[data-a=pact]'],
  ['Make a country pay tribute', () => S.vas.length, 'It will pay you every week', 'war', '[data-a=vas]'],
  ['Build a fortification', () => Object.values(S.forts).some(x => x), 'Protects a border province', 'war', '[data-a=fort]']];
const quest = n => { if (n < QU.length) return QU[n]; const k = 5 * (n - QU.length + 1); return [`Take ${PL(k, 'provinces')}`, () => won() >= k, `Taken: ${won()} / ${k}`, 'war', '[data-a=attack]']; };
const GT = { win: g => `Win ${PL(g, 'attacks')}`, bmb: g => `Make ${g} long-range strikes`, reb: () => 'Put down or break up a revolt', men: (g, x) => `Bring the army to ${PL(num(x.g), 'soldiers')}`, eq: () => 'Increase your equipment', sit: g => `Build or upgrade ${PL(g, 'sites')}`, dev: g => `Develop provinces ${PL(g, 'times')}`, frt: g => `Build ${g} fortification levels`, gdp: () => 'Grow the economy by 2%', pct: () => 'Find a new ally', mor: () => 'Bring morale to 85%', prv: g => `Capture ${g} new provinces`, vas: () => 'Make another country pay tribute', csh: (g, x) => `Save ${usd(x.g)} in the treasury`, adv: () => 'Run a tourism campaign', cty: g => `Build or upgrade ${g} buildings in the capital`, sts: () => 'Station troops in a province', aut: () => 'Set up a new steady production line' };
const GW = { win: 'war|[data-a=attack]', bmb: 'war|[data-a=bmo],#aat', reb: 'war|#rebl', men: 'men|#rn,#panel button', eq: 'eq|[data-a=bz]', sit: 'me|[data-a=sbulk]', dev: 'me|[data-a=sbulk]', frt: 'prov|[data-a=fort]', gdp: 'me|[data-a=sbulk]', pct: 'world|#wq', mor: 'me|#share', prv: 'war|[data-a=attack]', vas: 'war|[data-a=vas]', csh: 'me|[data-a=sbulk]', adv: 'me|[data-a=advert]', cty: 'me|[data-a=ct]', sts: 'prov|[data-a=mto]', aut: 'eq|[data-a=auto]' };
function gvT() {
  const L = E.gvs(), G = S.m.gv, need = E.lvNeed(G.lv); return `<div id="gvs"><h2>Missions, level ${G.lv}</h2><small>${PL(need - G.x, 'missions')} left to the next level. Rewards grow with every level, and rivals get a bit stronger too.</small><div class="bar" style="margin:8px 0"><i style="width:${G.x / need * 100}%"></i></div>${L.map(x => `<div class="item gv"><div><h3>${GT[x.k](nf(x.g - x.a), x)}</h3><div class="bar"><i style="width:${x.p * 100}%"></i></div><small>${nf(x.p * 100)}%. Reward ${usd(x.cash)}</small></div>${x.done ? btn('gvt', 'Claim', x.i, 'go') : `<div class="row">${btn('gshow', 'Show', GW[x.k])}${btn('gvs', 'Change', x.i, '', S.week < G.w ? `You can change the mission in ${PL(G.w - S.week, 'weeks')}` : 0)}</div>`}</div>`).join('')}</div>`;
}
const qGain = () => E.SC.pol[S.me].val * .04;
function rewards() { let n = 0; while (n < 20 && quest(S.m.quest + n)[1]()) n++; const x = E.box(); return { n, box: x.ok, cash: n * qGain() + (x.ok ? x.cash : 0) }; }
function nextStep() { // {t: başlıq, s: izah, b: düymə, hot}
  const m = S.m, go = (t, s, tb, el, l = 'Show') => ({ t, s, b: btn('gshow', l, tb + '|' + el, 'go') });
  if (S.ev && !holdOn()) return { t: `${esc(E.nm(S.ev.e))} is attacking!`, s: `Defend ${esc(E.P(S.ev.p)[0])}`, b: btn('raid', 'Defend', '', 'go'), hot: 1 };
  { const R = E.rebs().map(p => [p, E.rebSt(p)]).sort((a, b) => b[1].arm - a[1].arm || a[1].left - b[1].left)[0]; if (R) return { t: `${R[1].arm ? 'Armed revolt' : 'Protest'}: ${esc(E.P(R[0])[0])}`, s: rebWhat(R[1]), b: btn('rbo', 'Solve', R[0], 'go'), hot: 1 }; }
  if (S.dm) return { t: `${esc(E.nm(S.dm.o))} wants tribute!`, s: `${usd(E.dmPay())} a week. ${PL(Math.max(0, S.dm.t - S.week), 'weeks')} left to answer`, b: btn('dmo', 'Answer', '', 'go'), hot: 1 };
  if (S.of) return { t: S.of.k === 'vas' ? `Offers tribute: ${esc(E.nm(S.of.o))}` : `Wants an alliance: ${esc(E.nm(S.of.o))}`, s: S.of.k === 'vas' ? 'Wants peace and will pay you every week' : `${S.of.g > 0 ? `It also gives ${usd(S.of.g)}. ` : 'It will help in battle. '}${S.of.y ? esc(S.of.y[0].toUpperCase() + S.of.y.slice(1)) : ''}`, b: `<div style="display:flex;gap:6px">${btn('ofy', 'Accept', '', 'go')}${btn('ofn', 'No', '', '', 0).replace('<button', '<button style="min-width:52px"')}</div>`, hot: 1 };
  const r = rewards(); if (r.cash > 0) return { t: r.n && r.box ? 'Reward and treasury are ready!' : r.n ? 'The reward is ready!' : 'The treasury chest is full!', s: r.n ? `Completed: ${quest(m.quest)[0]}${r.n > 1 ? ` and ${r.n - 1} more` : ''}` : 'Take the collected money', b: btn('take', `Claim<br><small>+${usd(r.cash)}</small>`, '', 'go'), hot: 1 };
  const gd = E.gvs().find(x => x.done); if (gd) return { t: 'Mission complete!', s: GT[gd.k](nf(gd.g - gd.a), gd), b: btn('gvt', `Claim<br><small>+${usd(gd.cash)}</small>`, gd.i, 'go'), hot: 1 };
  const net = E.budget().net; if (m.cash < 0 || (net < 0 && m.cash < -net * 12)) return !E.levyWait() && m.mor >= 50 ? go('Money is running out!', 'Collect an emergency tax, morale drops by 12%', 'me', '[data-a=levy]') : go('Money is running out!', 'Raise the military budget or release extra troops', 'me', '#share');
  const f = E.myWars().map(w => w.a === S.me ? w.d : w.a).find(f => !E.vasInfo(f).no); if (f !== undefined) return go(`${esc(E.nm(f))} is weak now`, 'Demand land or tribute for peace', 'war', `[data-a=vas][data-v="${f}"]`);
  if (Object.values(m.inv).some(v => v.d >= 1) && m.ar === 0) return go('You have damaged equipment', 'Repair it so it returns to battle', 'eq', '[data-a=fixall]');
  const v = S.vas.find(v => v.l < 25); if (v) return go(`${esc(E.nm(v.o))} may revolt`, 'Lower the tribute or send aid', 'war', `[data-a=vrate][data-v="${v.o} 0"]`);
  const q = quest(m.quest), T = { t: q[0], s: `${q[2]}. Reward ${usd(qGain())}`, b: btn('gshow', 'Show', q[3] + '|' + q[4]) }; if (m.quest === 0) return T;
  const c = E.siteBest(1)[0]; if (c && m.cash > c.c * 4 && m.cash > net * 20) return go('Your money is lying idle', 'Build places that earn money', 'me', '[data-a=sbulk]'); return T;
}
/* üsyan pəncərəsi */
const rebWhat = r => r.arm ? r.core ? `${PL(num(r.n), 'rebels')}. They will loot the treasury in ${PL(r.left, 'weeks')}` : `${PL(num(r.n), 'rebels')}. The province will break away in ${PL(r.left, 'weeks')}` : `It may turn into an armed revolt in ${PL(r.left, 'weeks')}`;
const riskT = p => { const k = E.risk(p); return `<div><div class="item"><div><h3>Discontent: <span class="${k.v > 35 ? 'bad' : 'good'}">${nf(k.v)}%</span></h3><small>${S.rb[p] ? 'This province has already risen' : k.v > 35 ? 'A revolt is possible. Station troops or cut taxes' : 'Calm'}</small></div>${btn('mto', 'Bring troops', p)}</div>${k.L.length ? tbl(k.L.map(([t, v]) => [t, `<span class="${v > 0 ? 'bad' : 'good'}">${v > 0 ? '+' : '−'}${nf(Math.abs(v))}</span>`])) : ''}</div>`; };
function rebD(p) {
  const r = E.rebSt(p); if (!r || S.own[p] !== S.me) return closeD(); const c = E.rebCost(p), G = r.arm ? E.rebForce(p) : null;
  dialog(`<h2>${esc(E.P(p)[0])}: ${r.arm ? 'armed revolt' : 'public protest'}</h2><p>${rebWhat(r)}. Until the revolt ends, the province gives 30% of its income.</p>${G ? `<p>Your free troops: ${num(E.free())}. Power ratio: ${nf(strength(rebMy(p, G)) / Math.max(.001, strength(G)), 1)} : 1.</p>` : ''}
  <div class="srcs">${r.arm ? `<button data-a="rbf" data-v="${p} me" class="src go"><b>I will fight myself</b><small>You command the troops on the field yourself</small></button><button data-a="rbf" data-v="${p} auto" class="src"><b>Put down automatically</b><small>The result comes at once</small></button>` : `<button data-a="rbp" data-v="${p}" class="src go"><b>Break up with troops</b><small>Free, public morale drops by 3%</small></button>`}<button data-a="rbc" data-v="${p}" class="src" ${S.m.cash < c ? 'disabled' : ''}><b>Make concessions: ${usd(c)}</b><small>${S.m.cash < c ? 'Not enough money' : 'Ends without a fight and stays calm for long'}</small></button></div><h3>Other ways</h3><div class="srcs">${E.rebWays(p).map(x => `<button data-a="rbw" data-v="${p} ${x.k}" class="src" ${x.no ? `aria-disabled="true" data-why="${esc(x.no)}"` : ''}><b>${esc(x.t)}${x.c ? `, ${usd(x.c)}` : ''}</b><small>${x.no ? esc(x.no) : x.d}</small></button>`).join('')}</div>${riskT(p)}<div class="row">${btn('close', 'Later')}</div>`);
}
function rebT() { const L = E.rebs(), H = E.provs(S.me).filter(p => !S.rb[p]).map(p => [p, E.risk(p).v]).filter(x => x[1] > 35).sort((a, b) => b[1] - a[1]); return `<div id="rebl"><h3>Revolts at home</h3>${L.map(p => { const r = E.rebSt(p); return `<div class="item"><div><h3>${esc(E.P(p)[0])}: ${r.arm ? 'armed revolt' : 'protest'}</h3><small>${rebWhat(r)}</small></div>${btn('rbo', 'Solve', p, 'go')}</div>`; }).join('') || '<small>No revolts right now.</small>'}${H.length ? `<small>Provinces at risk: ${H.length}. The most unhappy:</small>${H.slice(0, 4).map(([p, v]) => `<div class="item"><div><h3>${esc(E.P(p)[0])}</h3><small>Discontent ${nf(v)}%</small></div>${btn('mto', 'Troops', p)}</div>`).join('')}` : ''}</div>`; }
/* avtomatik hücum: S.aa = {w: 0 bağlı | 1 müharibədə | 2 özü müharibə elan edir, r: üsyanları yatır} */
function defT() { // «Müharibə» bölməsinin ən yuxarısında
  return `<div id="adt"><div class="item"><div><h3>Automatic defence</h3><small>${holdOn() ? 'When attacked, the country lines up the army and defends itself, nothing pops up on the screen. While this section is open you can press “Defend” and command it yourself. Results are below' : 'Off: the game stops at every attack and asks you'}</small></div>${btn('adf', holdOn() ? 'On' : 'Off', '', holdOn() ? 'on' : '')}</div>${S.dl?.length ? tbl(S.dl.map(x => [`<span class="${x[2] ? 'good' : 'bad'}">${esc(x[1])}</span>`, `<small>Week ${x[0]}</small>`])) : ''}</div>`;
}
function autoT() {
  const a = S.aa || {}; return `<div id="aat"><h3>Automatic attack</h3><small>${['Off: you attack yourself.', 'Attacks the weakest province of a country you are at war with every 3 weeks. Only when you have the advantage.', 'If there is no war, declares war on a weak neighbour by itself. Stops when aggression reaches 50.'][a.w || 0]}</small><div class="row">${['Off', 'In war', 'Also declare wars'].map((t, i) => btn('aaw', t, i, 'gr' + ((a.w || 0) === i ? ' on' : ''))).join('')}</div>
  <div class="item"><div><h3>Automatic long-range strikes</h3><small>In war, planes and drones strike every week before the attack. Missiles are not used</small></div>${btn('aab', a.b ? 'On' : 'Off', '', a.b ? 'on' : '')}</div>
  <div class="item"><div><h3>Automatic action against revolts</h3><small>Breaks up protests and puts down armed revolts when strong enough</small></div>${btn('aar', a.r ? 'On' : 'Off', '', a.r ? 'on' : '')}</div>${a.no && a.w ? `<small>${esc(a.no)}</small>` : ''}${a.log?.length ? tbl(a.log.map(x => [esc(x[1]), `<small>Week ${x[0]}</small>`])) : ''}</div>`;
}
let glow = null;
function guide() {
  const g = $('guide'), on = S && S.over !== 'lost' && store.gd !== 0 && tab !== 'new'; if (g.hidden === !!on) g.hidden = !on; if (!on || busy) return;
  const a = nextStep(), h = `<div><b>${a.t}</b><small>${a.s}</small></div>${a.b}`; if (g.dataset.h !== h) { g.dataset.h = h; g.innerHTML = h; } g.classList.toggle('hot', !!a.hot);
}
function glowOn() { document.querySelectorAll('.glow').forEach(x => x.classList.remove('glow')); if (!glow || performance.now() > glow.t) { glow = null; return; } const L = [...$('panel').querySelectorAll(glow.q)], x = L.find(x => !off(x)) || L[0]; if (x) x.classList.add('glow'); return x; }
const money = c => '$' + nf(c * 1e6), nice = x => { if (x < 10) return Math.floor(x); const d = 10 ** Math.floor(Math.log10(x)); return Math.floor(x / d * 2) / 2 * d; };
const rlab = r => `${PL(num(F.n), 'troops')}, ${usd(F.n * r.cost)}. Pay ${usd(F.n * E.mercInfo().wage)} a week`;
/* mağaza pəncərəsi: silahı seç, haradan alacağını seç, sayı seç. bz.o = -1 öz zavodunuz */
const GRP = { arm: 'Armour and cavalry', art: 'Artillery', rk: 'Missiles', aa: 'Air defence', air: 'Aviation', uav: 'Drones', sea: 'Navy' };
const yearT = () => { const k = E.nextType(), b = E.budget().net; return `<div class="item"><div><h3>Equipment grows every year: +${nf(E.growRate() * 100)}%</h3><small>State factories give free equipment worth about ${usd(E.growVal())} a year, and old weapons are replaced by new ones (old weapons you bought yourself are not touched). The factory level speeds up growth.${b <= 0 || S.m.cash <= 0 ? ' <span class="bad">Stopped now: your weekly balance is negative.</span>' : ''}${k ? ` Next new weapon: ${TYPES[k].name}, ${ys(TYPES[k].from)}.` : ''}</small></div></div>`; };
// texnikanı harada saxlamaq: təhlükəsizlik faizi, ən yaxşı yerlər, xəritədə rənglə
let safM = 0; const safOn = () => safM && S && (tab === 'eq' || tab === 'prov'), safC = v => v >= 65 ? '#3f9d5a' : v >= 40 ? '#e3b93b' : '#b3372a', safW = v => v >= 65 ? 'safe' : v >= 40 ? 'medium' : 'dangerous';
const safP = v => `<span class="${v >= 65 ? 'good' : v >= 40 ? '' : 'bad'}">${nf(v)}%, ${safW(v)}</span>`, whyS = x => x.L.slice().sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).map(([t, v]) => [t, `<span class="${v > 0 ? 'good' : 'bad'}">${v > 0 ? '+' : '−'}${nf(Math.abs(v))}</span>`]);
const eqN = p => Object.values(E.eqAt(p)).reduce((a, b) => a + b, 0);
function depB(p) { // öz vilayətində
  const x = E.safety(p), d = E.depot() === p, to = S.dmv?.p === p, b = E.bunk(p), c = E.bunkCost(p); return `<div><div class="item"><div><h3>${d ? 'The equipment base is here' : 'For equipment'}: ${safP(x.v)}</h3><small>${to ? `Equipment is on its way here, ${PL(S.dmv.w, 'weeks')} left` : `Equipment stored here: ${nf(eqN(p))}`}</small></div>${d || to ? '' : btn('dpm', 'Move the base here', p, x.v >= 65 ? 'go' : '')}</div><div class="item"><div><h3>Shelter, level ${b} / 5</h3><small>Each level cuts equipment losses from missile strikes by 15%</small></div>${btn('dps', b >= 5 ? 'Full' : usd(c), p, '', b >= 5 || S.m.cash < c)}</div><details id="dpw"><summary>Why the safety is like this</summary>${tbl(whyS(x))}</details></div>`;
}
function depT() { // «Texnika» bölməsində
  const d = E.depot(), x = E.safety(d), all = E.provs(S.me).length, B = E.safest(3), best = B[0], ok = best[0] === d || best[1] - x.v < 8;
  return `<div id="dep"><h2>Where should I keep equipment?</h2><p>Base: <b>${esc(E.P(d)[0])}</b>, ${safP(x.v)}. ${nf(eqN(d))} pieces of equipment are here.${S.dmv ? ` Moving to ${esc(E.P(S.dmv.p)[0])}, ${PL(S.dmv.w, 'weeks')} left.` : ''}</p><small>${all < 2 ? 'You have one province: build a shelter.' : ok ? 'This is one of the best places, no need to move.' : `Advice: move it to ${esc(E.P(best[0])[0])}, it is ${nf(best[1] - x.v)}% safer.`} The enemy tries to hit the base most of all. Moving the base does not lower your attack or defence.</small>
  ${all > 1 ? `<h3 style="margin-top:10px">Safest places</h3>${B.map(([p, v], i) => { const w = E.safety(p).L.filter(q => q[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 2).map(q => q[0].toLocaleLowerCase('az')).join(', '); return `<div class="item"><div><h3>${i + 1}. ${esc(E.P(p)[0])}: ${safP(v)}</h3>${w ? `<small>Reason: ${w}</small>` : ''}</div>${p === d ? '<small class="good">baza</small>' : S.dmv?.p === p ? '<small>on the way</small>' : btn('dpm', 'Move here', p, i || ok ? '' : 'go')}</div>`; }).join('')}` : ''}<div class="row">${btn('dpv', safM ? 'Turn off map colours' : 'Show on the map', '', safM ? 'on' : '')}${btn('htg', 'View base', d)}</div></div>`;
}
let eqc = '', bz = null;
// silah şəkilləri: siyahı dərhal açılır, şəkillər bir-bir, görünənlərdən başlayaraq çəkilir
const EMP = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; let icoOn = 0;
const icoA = (k, y) => { if (Battle.hasIco(k)) return `src="${Battle.icon(k, y)}"`; if (!icoOn) { icoOn = 1; setTimeout(icoGo, 30); } return `src="${EMP}" data-ic="${k}"`; };
function icoGo() { const L = [...document.querySelectorAll('img[data-ic]')]; if (!L.length || !S) { icoOn = 0; return; } const h = innerHeight, x = L.find(i => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < h; }) || L[0], k = x.dataset.ic; try { const u = Battle.icon(k, E.year()); for (const i of L) if (i.dataset.ic === k) { i.src = u; i.removeAttribute('data-ic'); } } catch { x.removeAttribute('data-ic'); } setTimeout(icoGo, 16); }
function shopT() {
  const { k, o } = bz, t = TYPES[k], y = E.year(), L = E.market()[k] || [], x = o < 0 ? null : L.find(q => q.o === o); if (o >= 0 && !x) { bz.o = -1; return shopT(); }
  const p = x ? x.c : E.cost(k, 'make'), mx = Math.max(0, Math.floor(Math.min(x ? x.n : 1e6, Math.max(0, S.m.cash) / p))), n = bz.n = clamp(Math.round(bz.n) || 1, 1, Math.max(1, mx)), w = x ? x.w : E.makeW(k), a = age(k, y);
  const st = t.cat === 'sea' ? [] : [['Against infantry', t.ds, 2], ['Against armour', t.dh, 3.6], ['Against air', t.da, 3.5], ['Strength', t.h, 2], ['Range', t.r, 1000], ['Speed', t.v, 250]], src = (id, nmT, c, wk, more) => `<button data-a="bzo" data-v="${id}" class="src${id === o ? ' on' : ''}" aria-pressed="${id === o}"><b>${nmT}</b><span>${usd(c)}</span><small>${PL(wk, 'weeks')}${more}</small></button>`;
  return `<div class="wp"><img src="${Battle.icon(k, y)}" alt="" width="84" height="84"><div><h2>${t.name}</h2><small>${GRP[grpOf(k)]}. You have: ${nf(S.m.inv[k]?.n || 0)}. Treasury: ${usd(S.m.cash)}</small></div></div>${a < 1 ? `<p class="bad">Outdated: combat power ${nf(a * 80)}%.</p>` : ''}
  ${st.length ? `<div class="sts">${st.map(([l, v, m]) => `<span>${l}</span><div class="bar"><i style="width:${clamp(v / m * 100, 0, 100)}%"></i></div>`).join('')}</div>` : `<p>${t.lift ? `Carries ${PL(nf(t.lift), 'troops')}.` : 'Carries no troops.'}${k === 'lst' ? '' : ' Strengthens your troops in coastal battles.'}</p>`}
  <h3>From where?</h3><div class="srcs">${src(-1, 'My own factory', E.cost(k, 'make'), E.makeW(k), '')}${L.map(q => src(q.o, esc(E.nm(q.o)) + (E.allied(q.o, S.me) ? ' (ally)' : ''), q.c, q.w, `, ${nf(q.n)} available`)).join('')}</div>${L.length ? '' : '<small>No country abroad sells this now.</small>'}
  <div class="buyb"><h3>How many?</h3><div class="row qn">${btn('bzn', '−', -1, '', n <= 1)}<input id="bzi" type="number" inputmode="numeric" min="1" max="${Math.max(1, mx)}" value="${n}" aria-label="Number">${btn('bzn', '+', 1, '', n >= mx)}${btn('bzn', `All: ${nf(mx)}`, 'max', '', mx < 2)}</div>
  <div class="row">${btn('bzb', mx < 1 ? 'Not enough money' : `Buy: ${usd(p * n)}, arrives in ${PL(w, 'weeks')}`, '', 'go', mx < 1)}${btn('close', 'Close')}</div></div>`;
}
const shopR = () => { const y = $('modal').firstChild?.scrollTop || 0; dialog(shopT()); $('modal').firstChild.scrollTop = y; };
/* tarixin əsas anları: il, ölkə, ad, izah */
const MOM = [[-323, 'Macedonia|Empire of Alexander', 'Alexander\'s empire', 'Hold the lands left by the great conqueror'], [-216, 'Carthage', 'Hannibal against Rome', 'The year of the Battle of Cannae'], [-52, 'Roman Republic', 'Caesar\'s campaigns', 'The end of the Gallic War'], [1220, 'Mongol Empire', 'The march of Genghis Khan', 'From Central Asia to the west'], [1402, 'Timurid Empire', 'Timur', 'The year of the Battle of Ankara'], [1453, 'Ottoman Empire', 'The conquest of Constantinople', 'The year of Mehmed II'], [1530, 'Safavids', 'Safavid Empire', 'The time of Shah Tahmasp'], [1588, 'Safavids', 'Shah Abbas', 'Revive a weakened state'], [1709, 'Tsardom of Muscovy', 'The year of Poltava', 'Peter I against Sweden'], [1736, 'Safavids', 'Nader Shah', 'The year Nader took the throne'], [1805, 'France', 'Napoleon', 'The year of Austerlitz'], [1861, 'USA', 'The year of the US Civil War', 'An army of the industrial age'], [1914, 'Ottoman Empire', 'First World War', 'An empire on four fronts'], [1941, 'USSR', 'Second World War', 'The Eastern Front opens'], [2020, 'Azerbaijan', 'Karabakh, 2020', 'The year of the 44-day war'], [2026, 'Azerbaijan', 'Today', 'With real statistics']];
let momC = null;
const moms = () => momC ??= MOM.map(([y, n, t, d]) => { const s = E.scenario(y), i = s.pol.findIndex(q => n.split('|').includes(q.name)), q = s.pol[i]; return i < 0 ? null : { y, t, d, i, n: q.name, c: q.val * .6, m: q.mil }; }).filter(Boolean);
const momT = () => `<div><h3>Key moments of history</h3><small>Tap one: the year and country are chosen, with the starting money and army shown next to it.</small><div class="moms">${moms().map((m, j) => `<button data-a="mom" data-v="${j}" class="src${m.y === NY && m.i === pick ? ' on' : ''}" aria-pressed="${m.y === NY && m.i === pick}"><b>${ys(m.y)}: ${m.t}</b><small>${esc(m.n)}. ${m.d}</small><small>${usd(m.c)}, ${PL(num(m.m), 'soldiers')}</small></button>`).join('')}</div></div>`;
let sel1 = -1; // seçilmiş satıcı ölkə, -1 = ən ucuzu
function sellersT() { // xaricdən alış: kimdən
  const M = E.market(), c = {}; for (const k in M) for (const x of M[k]) (c[x.o] ??= { n: 0, w: x.w }).n++; const L = Object.keys(c).map(Number).sort((a, b) => (E.allied(b, S.me) - E.allied(a, S.me)) || S.p[b].rel - S.p[a].rel || c[b].n - c[a].n); if (!L.includes(sel1)) sel1 = -1;
  if (!L.length) return '<p>No country sells you equipment now. Send aid to improve relations, or produce it yourself.</p>';
  return `<label class="f">Who do you buy from?<select id="slr"><option value="-1">Cheapest seller</option>${L.map(o => `<option value="${o}" ${o === sel1 ? 'selected' : ''}>${esc(E.nm(o))}${E.allied(o, S.me) ? ', ally' : ''} (relations ${nf(S.p[o].rel)}, ${PL(c[o].w, 'weeks')})</option>`).join('')}</select></label><small>Good relations lower the price. A country you are at war with does not sell you weapons.</small>${sel1 >= 0 ? `<div class="row">${btn('aid', `Send aid, ${usd(E.aidCost(sel1))}`, sel1, '', S.m.cash < E.aidCost(sel1))}</div>` : ''}`;
}
const sname = s => s.nm || E.scenario(s.y, s.reg).pol[s.me].name; let mode = 0, regP = -1, twS = 0; const regA = () => mode === 2 ? { p: regP, t: 1, s: twS } : { p: regP, t: 0 }; // mode: 0 ölkə, 1 rayon, 2 qəsəbə
const lostT = () => { const o = S.reg ? E.scenario(S.y).own[S.reg.p] : S.me, L = E.scenario(S.y).pol[o].pr.map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')); return `<div class="buy"><h3>Rise again from one place</h3><p>The world stays as it is. Start with one district or settlement of your homeland and win your land back.</p><label class="f">From<select id="rbp">${L.map(([p, n]) => `<option value="${p}">${esc(n)} (${num(E.SC.pp[p])} people)</option>`).join('')}</select></label><div class="row">${btn('reborn', 'Go on with a district', 0, 'go gr')}${btn('reborn', 'With a settlement (hard)', 1, 'gr')}</div></div>`; };
/* ---------- hesab, quraşdırma, köçürmə ---------- */
const regOpts = mine => { // yeni tutulanlar ayrıca qrupda, hər birinin yanında uyğun adam sayı
  const L = mine.map(p => [p, E.P(p)[0], E.recruitInfo({ ...F, reg: p }).pool]).sort((a, b) => a[1].localeCompare(b[1])), g = (t, X) => X.length ? `<optgroup label="${t}">${X.map(([p, n, k]) => `<option value="${p}" ${F.reg === p ? 'selected' : ''}>${esc(n)}: ${num(k)} people</option>`).join('')}</optgroup>` : '', own = p => E.SC.own[p] === S.me;
  return `<option value="-1">All provinces: ${num(E.recruitInfo({ ...F, reg: -1 }).pool)} people</option>${g('Newly conquered', L.filter(x => !own(x[0])))}${g('My own provinces', L.filter(x => own(x[0])))}`; };
const accT = () => { const u = Net.google() ? Net.user() : null, inst = typeof App !== 'undefined' && App.can(); return `<div class="buy"><h3>Account and phone</h3>${Net.google() ? u ? `<p>${esc(u.name)}<br><small>${esc(u.mail)}</small></p><small>${cok ? 'Your campaigns are kept in this account. Sign in with the same account on another phone and go on.' : 'Loading campaigns…'}</small><div class="row">${btn('gout', 'Sign out')}</div>` : `<small>If you sign in, your game is not lost and goes on on any phone.</small><div class="row">${btn('gin', 'Sign in with Google', '', 'go gr')}</div>` : ''}<div class="row">${inst || window.claude ? btn('inst', 'Install on phone', '', 'go gr') : ''}${btn('xcp', 'Continue elsewhere', '', 'gr')}</div></div>`; };
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, pipe = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const HOME = 'https://elizadecavid778.github.io/taleyin-xeritesi/', linkT = u => `<input type="text" id="xu" readonly value="${esc(u)}" aria-label="Game link">`;
async function playUrl() { if (!S) return HOME; try { return HOME + '#' + (await xOut(store.cur)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch { return HOME; } }
async function copyF(t, ok) { try { await navigator.clipboard.writeText(t.value); toast(ok); } catch { t.focus(); t.select(); let r = false; try { r = document.execCommand('copy'); } catch { } toast(r ? ok : 'The text is selected: press and hold it, then choose “Copy”'); } }
async function hashIn() { // linklə gələn kampaniya
  const h = location.hash, D = /^#D-([a-z0-9]{4,10})$/i.exec(h); if (D) { history.replaceState(null, '', location.pathname + location.search); store.fr = D[1].toLowerCase(); store.om = 'fr'; persist(); oseg = 'duel'; setTimeout(() => { tab = 'fight'; render(1); toast('You joined a friend\'s room'); frGo(); announce(); }, 400); return; } const R = /^#R-([a-z0-9]{4,10})$/i.exec(h); if (R) { history.replaceState(null, '', location.pathname + location.search); setTimeout(() => lvOpen('R' + R[1].toLowerCase()), 400); return; } if (!h.startsWith('#TX1.')) return; history.replaceState(null, '', location.pathname + location.search);
  try { const id = await xIn(h.slice(1), 1); if (S) save(); S = null; open(id); setTimeout(() => toast('The campaign is open, go on'), 300); return 1; } catch { toast('The campaign in the link is incomplete. Copy the link again', 1); }
}
async function xOut(id) { if (S) save(); const d = { slots: store.slots.filter(s => s.v === 2 && (!id || s.id === id)).slice(0, 30), xp: store.xp, wins: store.wins, nick: store.nick }; return 'TX1.' + b64(await pipe(new TextEncoder().encode(JSON.stringify(d)), new CompressionStream('deflate-raw'))); }
async function xIn(t, one) { // kod kənardan gəlir: yalnız gözlənilən formanı qəbul et
  t = t.replace(/\s/g, ''); t = t.slice(Math.max(0, t.indexOf('TX1.'))).replace(/-/g, '+').replace(/_/g, '/'); if (!t.startsWith('TX1.') || t.length > 4e6) throw 0; const d = JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(atob(t.slice(4)), c => c.charCodeAt(0)), new DecompressionStream('deflate-raw')))), N = Number.isFinite;
  const L = (Array.isArray(d.slots) ? d.slots : []).filter(s => s && s.v === 2 && /^\w{1,40}$/.test(s.id) && [s.y, s.me, s.week, s.at, s.own, s.pwr].every(N) && s.m && Array.isArray(s.p) && Array.isArray(s.od) && ['', 'won', 'lost'].includes(s.over)).filter(s => { try { return !!sname(s); } catch { return false; } }); if (!L.length) throw 0;
  if (one) { const o = store.slots.find(s => s.id === L[0].id); if (o && L[0].week >= o.week) store.slots = store.slots.filter(s => s !== o); } // linkdəki daha irəlidirsə, onu götür
  for (const s of L) delete store.del[s.id]; const n = merge({ slots: L, xp: N(d.xp) ? d.xp : 0, wins: N(d.wins) ? d.wins : 0, nick: d.nick, del: {} }); persist(1); return one ? L[0].id : n;
}
// dil: ingilis versiyası ayrıca faylda (en.js) hazır qurulub, seçim yadda qalır və oyun eyni yerdən davam edir
let LANG = 'az'; try { if (localStorage.getItem('taley-lang') === 'en') LANG = 'en'; } catch { }
const langT = () => `<div class="row" role="group" aria-label="Dil / Language">${[['az', 'Azərbaycanca'], ['en', 'English']].map(([k, n]) => btn('lang', n, k, 'gr' + (LANG === k ? ' on' : ''))).join('')}</div>`;
const V = {
  new() {
    const sc = E.scenario(NY), l = sc.pol.map((q, i) => [i, E.scPower(sc, i)]).sort((a, b) => b[1] - a[1]), q = sc.pol[pick] || sc.pol[0], r = l.findIndex(x => x[0] === pick) + 1, e = k => q.est.includes(k) || mode ? ' (estimate)' : ''; if (q.pr.length < 2) mode = 0; if (mode && !q.pr.includes(regP)) regP = q.pr.find(p => p !== q.cap) ?? q.pr[0]; const s1 = mode ? E.scenario(NY, regA()) : sc, i1 = mode ? s1.pol.length - 1 : pick, q1 = s1.pol[i1] || q;
    return `${store.slots.length ? `<div><h2>My campaigns</h2>${store.slots.map(s => { const n = sname(s); return `<div class="item"><div><h3>${esc(n)}, ${ys(s.y)}</h3><small>Year ${ys(s.y + Math.floor(s.week / 52))}, state ${+s.el || 1}, ${PL(s.own, 'provinces')}, power ${pw(s.pwr)}${s.over === 'lost' ? ', defeated' : s.over === 'won' ? ', won' : ''}</small></div><div class="row">${s.over === 'lost' ? btn('rise', 'Go on with a district', s.id, 'go') : btn('open', 'Continue', s.id, 'go')}${btn('del', 'Delete', s.id)}</div></div>`; }).join('')}</div>` : ''}
    ${accT()}
    ${langT()}
    <div id="newk"><h2>New campaign</h2><p class="dim">Choose a moment in history or type a year yourself.</p></div>
    ${momT()}
    <div class="two"><label>Year<input type="number" id="yr" min="1" max="2026" value="${Math.abs(NY)}"></label><label>Era<select id="yera"><option value="1">AD</option><option value="-1" ${NY < 0 ? 'selected' : ''}>BC</option></select></label></div>
    <div class="chips">${[-323, 1200, 1400, 1492, 1650, 1783, 1914, 1919, 1938, 1960, 1994, 2026].map(y => btn('year', ys(y), y, y === NY ? 'on' : '')).join('')}</div>
    <small>${sc.mod ? 'Today\'s borders and real statistics.' : `Map: borders of the year ${ys(sc.src)}${sc.src !== NY ? ' (closest year in the source)' : ''}. Numbers for old periods are estimates.`}</small>
    ${elT()}
    <div><h3>What do you start with?</h3><div class="row">${['Country', 'District', 'Settlement'].map((t, i) => btn('mode', t, i, 'gr' + (mode === i ? ' on' : ''), i && q.pr.length < 2)).join('')}</div>${mode ? `<small>${mode === 1 ? 'One district becomes independent. You start with a small army and take neighbouring provinces.' : 'The hardest start: one settlement inside a district is yours. Choose the district first, then the settlement. Unite the neighbouring settlements to hold the whole district.'} Nobody attacks you for the first 20 weeks.</small>` : ''}</div>
    ${mode ? `<label class="f">${esc(q.name)}: where do you start? You can also tap the map<select id="rgp">${q.pr.map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')).map(([p, n]) => `<option value="${p}" ${p === regP ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>${mode === 2 ? `<label class="f">Which settlement of the ${esc(E.P(regP)[0])} district?<select id="tws">${E.towns(regP).map((n, i) => `<option value="${i}" ${i === twS ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}` : ''}
    <div><h2>${esc(q1.name)}</h2><p class="dim">${mode ? (mode === 2 ? esc(E.P(regP)[0]) + ' district, ' : '') + esc(q.name) + ' territory' : `Number ${r} by power, ${PL(q.pr.length, 'provinces')}`}</p></div>${kv([['population', num(q1.pop)], ['GDP', usd(q1.gdp)], ['soldiers' + e('m'), num(q1.mil)], ['military spending per year' + e('s'), usd(q1.val)]])}
    ${mode ? `<label class="f">Name of your new state (optional)<input type="text" id="dn0" maxlength="24" value="${esc(dn0)}" placeholder="${esc(q1.name)}" autocomplete="off"></label>` : ''}${btn('begin', `Start with ${esc(q1.name)}`, '', 'go')}<div><h3>Its army</h3>${armyT(E.army(i1, s1))}<small>Equipment numbers are worked out from military spending, not an exact list.</small></div><label class="f" for="q">Tap the map or search<input id="q" type="search" value="${esc(query)}" placeholder="For example: ${NY > 1500 && NY < 1730 ? 'Safavids' : 'Azerbaijan'}"></label><div class="list" id="ql">${plist(sc, l)}</div>
    <small>Sources: Natural Earth (provinces), Historical Basemaps (historical borders, GPL-3.0), Our World in Data, World Bank, SIPRI. Provinces follow today's division, some are merged.</small>`;
  },
  me() {
    const m = S.m, b = E.budget(), x = E.box();
    const pg = E.grow(), pn = E.popOf(S.me); return `<div class="item" id="dnt"><div><h3>${esc(E.nm(S.me))}</h3><small>The name of your state is shown on the map and in the news</small></div>${btn('dnm', 'Rename')}</div><div class="buy" id="ctin"><div class="item"><div><h3>Capital: ${esc(S.city?.[E.capOf(S.me)]?.nm || E.P(E.capOf(S.me))[0])}</h3><small>Enter the city: build, upgrade, decorate</small></div>${btn('ct', 'Enter', E.capOf(S.me), 'go')}</div></div>${lordT()}${twnT()}${gvT()}${kv([['population', num(pn)], ['growth per year', nf(pg * 100, 1) + '%', pg < 0 ? 'bad' : 'good'], ['new people a year', (pg < 0 ? '−' : '+') + num(Math.abs(pn * pg))]])}<div><h2>Money</h2>${tbl([['Military budget', '+' + usd(b.tax)], [`${E.year() < 1850 ? 'Pilgrims and merchants' : 'Tourism'} (${num(b.tourists)} people)`, '+' + usd(b.tur)], ['Trade deals', '+' + usd(b.trd)], ...(b.xr ? [['Tribute', '+' + usd(b.xr)]] : []), ['Buildings', '+' + usd(b.site)], ['Equipment upkeep', '−' + usd(b.up)], ['Pay', '−' + usd(b.wage)], ...(b.lp ? [[`Tribute you pay (${esc(E.nm(S.lord.o))})`, '−' + usd(b.lp)]] : []), ...(b.int ? [['Loan interest', '−' + usd(b.int)]] : []), ['Weekly balance', `<span class="${b.net < 0 ? 'bad' : 'good'}">${usd(b.net)}</span>`]])}</div>
    <div><h3>Military budget: ${nf(m.share, 1)}% of GDP</h3><input type="range" id="share" min="0.5" max="35" step="0.5" value="${m.share}" aria-label="Military budget"><small>A high budget slows the economy and lowers public morale. GDP: ${usd(b.G)}. Aggression ${nf(S.agg)}/100 cuts income by ${nf((1 - b.sanc) * 100)}%.</small></div>
    ${fundT()}
    <div><div class="item"><div><h3>${E.year() < 1850 ? 'Invite guests' : 'Tourist campaign'}</h3><small>${m.ad ? `Running, ${PL(m.ad, 'weeks')} left` : 'Tourism income +70% for 12 weeks. War scares tourists away'}</small></div>${btn('advert', usd(E.adCost()), '', '', m.ad || m.cash < E.adCost())}</div>
    <div class="item"><div><h3>Loan: ${usd(m.loan)}</h3><small>Limit ${usd(E.loanMax())}, 10% a year</small></div><div class="row">${btn('loan', 'Take', 1)}${btn('loan', 'Repay', -1, '', !m.loan)}</div></div>
    <div class="item"><div><h3>Trade: ${S.trade.length} / 8 deals</h3><small>${S.trade.length ? S.trade.map(o => esc(E.nm(o))).join(', ') : 'Tap a country on the map and make a deal'}</small></div></div></div>
    <div class="item"><div><h3>Treasury chest</h3><small>${x.ok ? 'Fills every week, full after 26 weeks' : `Ready in ${PL(x.wait, 'weeks')}`}</small></div>${btn('take', x.ok ? `Claim +${usd(x.cash)}` : 'Wait', '', x.ok ? 'go' : '', !x.ok)}</div>
    <div class="item"><div><h3>Emergency tax</h3><small>${E.levyWait() ? `${PL(E.levyWait(), 'weeks')} until you can collect again` : 'Money comes at once, morale drops by 12%'}</small></div>${btn('levy', '+' + usd(E.levyGain()), '', '', !!E.levyWait())}</div>
    ${bestT()}
    <details id="dbl"><summary>State buildings</summary>${m.ord.filter(o => o.b).map(o => `<p class="dim">${E.B[o.b][0]} is being built, ${PL(o.w, 'weeks')} left</p><div class="bar"><i style="width:${100 - o.w / o.t * 100}%"></i></div>`).join('')}${Object.entries(E.B).map(([k, x]) => `<div class="item"><div><h3>${x[0]}, level ${m.bl[k]}</h3><small>Each level: ${x[1]}</small></div>${btn('build', m.bl[k] >= 10 ? 'Full' : usd(E.buildCost(k)), k, '', m.bl[k] >= 10 || m.cash < E.buildCost(k) || m.ord.some(o => o.b))}</div>`).join('')}</details>
    ${accT()}
    <div class="row">${btn('lang', LANG === 'en' ? 'Dil: Azərbaycanca' : 'Language: English')}${btn('snd', Snd.on ? 'Sound is on' : 'Sound is off', '', Snd.on ? 'on' : '')}${btn('mus', Snd.mus ? 'Music is on' : 'Music is off', '', Snd.mus ? 'on' : '')}${btn('ar', m.ar === 0 ? 'Automatic repair is off' : 'Automatic repair is on', '', m.ar === 0 ? '' : 'on')}</div>
    <div class="row">${btn('help', 'How to play')}${btn('gd', store.gd === 0 ? 'Guide is off' : 'Guide is on', '', store.gd === 0 ? '' : 'on')}${btn('calm', S.calm ? 'Other countries do not fight' : 'Other countries fight too', '', S.calm ? '' : 'on')}${btn('menu', 'My campaigns and new game')}</div><small>${cok ? 'The game is saved in your account.' : 'The game is saved in this browser.'} Time runs while the game is closed too: 20 minutes = 1 week, up to 24 hours.</small>`;
  },
  men() {
    const mine = E.provs(S.me); if (F.reg >= 0 && !mine.includes(F.reg)) F.reg = -1; const m = S.m, r = E.recruitInfo(F), max = Math.floor(Math.min(r.pool, Math.max(0, m.cash) / r.cost)); F.n = clamp(F.n || Math.round(max / 4), 0, max);
    return `<div><h2>Troops</h2></div>${kv([['soldiers', num(m.men)], ['ready for battle', num(E.free())], ['average quality', nf(m.ql * 100) + '%'], ['wounded', num(m.wnd.reduce((s, w) => s + w[0], 0))]])}${deployT()}
    ${(() => { const z = E.mercInfo(), hv = Math.floor(Math.min(z.left, Math.max(0, m.cash) / z.cost)), L = [...new Set([nice(z.left * .1), nice(z.left * .4)])].filter(n => n > 0 && n < z.left); return `<div class="buy"><h3>Hire mercenaries</h3><small>Already trained, arrive in 1 week. ${money(z.cost)} each. ${num(z.left)} are available now, more every week.</small><div class="row">${L.map(n => btn('merc', `+${num(n)}<br><small>${usd(n * z.cost)}</small>`, n, 'gr', n > hv)).join('')}${btn('merc', `Most: ${num(hv)}<br><small>${usd(hv * z.cost)}</small>`, hv, 'go gr', hv < 1)}</div>${hv < 1 ? `<small class="bad">${z.left < 1 ? 'No mercenaries left, wait a few weeks.' : 'Not enough money.'}</small>` : ''}</div>`; })()}
    <div class="buy"><h3>Recruit your own people</h3><label class="f">From which province<select id="reg" data-f="reg">${regOpts(mine)}</select></label>
    <div class="two"><label>Lowest age<select id="a0" data-f="a0">${ages(18, F.a1, F.a0)}</select></label><label>Highest age<select id="a1" data-f="a1">${ages(F.a0, 55, F.a1)}</select></label></div>
    <div class="two"><label>Service<select id="vol" data-f="vol"><option value="1">Volunteers</option><option value="0" ${F.vol ? '' : 'selected'}>Conscription</option></select></label><label>Training<select id="wk" data-f="wk">${[2, 4, 8, 12, 20, 30].map(w => `<option value="${w}" ${F.wk === w ? 'selected' : ''}>${PL(w, 'weeks')}</option>`).join('')}</select></label></div>
    <p><b>${num(r.pool)}</b> suitable people. ${money(r.cost)} each, quality ${nf(r.ql * 100)}%.</p>${F.reg >= 0 && E.SC.own[F.reg] !== S.me ? '<small>Conquered province: more people come as they get used to you.</small>' : ''}
    <div class="row">${[.25, .5, 1].map(x => btn('rset', x === 1 ? 'At most' : x * 100 + '%', x, 'gr' + (max && F.n === Math.floor(max * x) ? ' on' : ''), max < 1)).join('')}</div>
    <div class="two" style="align-items:end"><label>Number of troops<input type="number" id="rnn" min="0" max="${max}" value="${F.n}" inputmode="numeric"></label><input type="range" id="rn" min="0" max="${max}" value="${F.n}" aria-label="Number of troops" style="height:44px"></div><p id="rnl">${rlab(r)}</p>
    ${btn('recruit', 'Recruit and send to training', '', 'go', max < 1)}${max < 1 ? `<small class="bad">${r.pool < 1 ? 'No suitable people left: widen the age range or choose another province.' : 'Not enough money.'}</small>` : ''}
    <small>Longer training raises quality. Conscription is cheap and gives many people but lowers morale.</small></div>
    <small>In your country troops do not grow by themselves: only when you recruit or hire mercenaries. The wounded recover and return. Rival armies grow every week.</small>
    ${m.ord.some(o => o.m) ? `<div><h3>In training</h3>${tbl(m.ord.filter(o => o.m).map(o => [`${num(o.m)} people, age ${o.a[0]}–${o.a[1]}${o.r >= 0 ? ', ' + esc(E.P(o.r)[0]) : ''}`, o.w + ' weeks']))}</div>` : ''}
    ${m.coh.length ? `<div><h3>Latest graduates</h3>${tbl(m.coh.map(c => [`${num(c[1])} people, age ${c[2][0]}–${c[2][1]}${c[3] >= 0 ? ', ' + esc(E.P(c[3])[0]) : ''}`, nf(c[4] * 100) + '%']))}</div>` : ''}${btn('dismiss', `Discharge 10% (−${num(m.men * .1)})`)}`;
  },
  eq() {
    const m = S.m, y = E.year(), av = new Set(E.types(y)), kn = new Set(E.known(y)), has = k => m.inv[k] && m.inv[k].n + m.inv[k].d > 0, all = [...new Set([...kn, ...Object.keys(m.inv)])], dm = all.filter(k => m.inv[k]?.d > 0), gs = Object.keys(GRP).filter(g => all.some(k => grpOf(k) === g)); if (eqc && !gs.includes(eqc)) eqc = '';
    const row = k => { const t = TYPES[k], v = m.inv[k] || { n: 0, d: 0 }, sl = how === 'buy' ? E.seller(k, sel1) : null, can = how === 'make' ? kn.has(k) : !!sl, p = sl ? sl.c : E.cost(k, 'make'), mx = Math.floor(Math.min(sl ? sl.n : 1e9, Math.max(0, m.cash) / p)), n = Math.min(sl ? sl.n : 1e9, Math.max(1, Math.round(E.SC.pol[S.me].val * .012 / p))), a = m.auto[k] || 0, q = m.ord.filter(o => o.k === k); return `<div class="item"><div class="wp"><img ${icoA(k, y)} alt="" width="52" height="52"><div><h3>${t.name}: ${nf(v.n)}</h3><small>${how === 'buy' ? sl ? `${esc(E.nm(sl.o))} sells: ${usd(p)} each, ${PL(sl.w, 'weeks')}, ${nf(sl.n)} available` : 'Nobody abroad sells it' : `${usd(p)} each, ${PL(E.makeW(k), 'weeks')}`}${can && mx < 1 ? '. <span class="bad">Not enough money</span>' : ''}${v.d ? `. Damaged ${nf(v.d)}` : ''}${t.lift ? `. Carries ${PL(nf(t.lift), 'troops')}` : ''}${q.length ? `. Arriving: ${nf(q.reduce((s, o) => s + o.n, 0))}, in ${PL(q[0].w, 'weeks')}` : ''}</small></div></div><div class="row">${btn('bz', 'Choose', k, 'go')}${can ? btn('eq', '+1', k + ' 1', '', m.cash < p) + (n > 1 ? btn('eq', '+' + nf(n), k + ' ' + n, '', m.cash < p * n) : '') : ''}${v.d ? btn('fix', 'Repair', k) : ''}</div>${can && how === 'make' ? `<small>Steady production: ${nf(a)} / week</small><div class="row">${btn('auto', '−', k + ' -1', '', !a)}${btn('auto', '+', k + ' 1')}${v.n ? btn('sell', 'Sell', k) : ''}</div>` : ''}</div>`; };
    const old = all.filter(k => !av.has(k) && !has(k) && (!eqc || grpOf(k) === eqc));
    return `${depT()}${yearT()}<div><h2>Equipment shop</h2><p class="dim">All weapons invented up to the year ${ys(y)}. With “Choose” you pick your own factory or a country that sells.</p></div><div class="row">${btn('how', 'Produce at home', 'make', how === 'make' ? 'on gr' : 'gr')}${btn('how', 'Buy abroad', 'buy', how === 'buy' ? 'on gr' : 'gr')}</div><small>${how === 'make' ? 'Cheap, takes a few weeks in the factory.' : 'Expensive but comes fast. Each country sells different weapons and amounts.'}</small>${how === 'buy' ? sellersT() : ''}
    <div class="chips">${btn('eqc', 'All', '', eqc ? '' : 'on')}${gs.map(g => btn('eqc', GRP[g], g, eqc === g ? 'on' : '')).join('')}</div>
    ${dm.length ? `<div class="quest"><h3>Damaged equipment</h3><span>${dm.map(k => `${TYPES[k].name}: ${nf(m.inv[k].d)}`).join(', ')}</span>${btn('fixall', `Repair all, ${usd(dm.reduce((s, k) => s + m.inv[k].d * E.repairCost(k), 0))}`, '', 'go')}</div>` : ''}
    ${gs.filter(g => !eqc || g === eqc).map(g => { const L = all.filter(k => grpOf(k) === g && (av.has(k) || has(k))); return L.length ? `<div><h3>${GRP[g]}</h3>${g === 'sea' ? `<small>Ships carry troops, warships strengthen coastal battles: now +${nf(E.navy() * 100)}%.</small>` : ''}${L.map(row).join('')}</div>` : ''; }).join('')}
    ${old.length ? `<details id="olds"><summary>Old weapons (${old.length})</summary><small>Cheap, but fights poorly in this period.</small>${old.map(row).join('')}</details>` : ''}
    <div><h3>Modernisation</h3><small>Each level raises the power of that branch by 8%.</small>${Object.keys(CATS).filter(c => c === 'inf' || (c !== 'sea' && all.some(k => TYPES[k].cat === c && (av.has(k) || has(k))))).map(c => `<div class="item"><div><h3>${CATS[c]}, level ${m.mod[c]}</h3></div>${btn('modern', usd(E.modCost(c)), c, '', m.cash < E.modCost(c) || m.mod[c] >= 10)}</div>`).join('')}</div>`;
  },
  war() {
    const myS = p => { const a = E.attPool(p); return strength(E.myForce(a.men, a.eq)); };
    const ws = E.myWars(), oth = S.wars.filter(w => !ws.includes(w));
    return `<h2>War</h2>${S.ev ? `<div class="quest"><h3>${evWho(S.ev)}: ${S.ev.h?.length ? 'joint ' : ''}attack on ${esc(E.P(S.ev.p)[0])}!</h3>${holdOn() ? '<span>The country will defend itself. Press if you want to command.</span>' : ''}${btn('raid', 'Defend', '', 'go')}</div>` : ''}${defT()}${lordT()}${wdT(!ws.length)}
    ${ws.length ? ws.map(w => { const f = w.a === S.me ? w.d : w.a, x = E.peaceInfo(f), L = E.provs(f), T = L.filter(p => !E.canAttack(p)).map(p => [p, E.P(p)[0]]); return `<div style="display:grid;gap:10px"><h3>${esc(E.nm(f))}: ${PL(L.length, 'provinces')} left</h3><div class="duel"><div><span class="big">${pw(E.power(S.me))}</span><br><small>your losses ${num(w.a === S.me ? w.la : w.ld)}</small></div><small>${PL(w.w, 'weeks')}</small><div><span class="big">${pw(E.power(f))}</span><br><small>its losses ${num(w.a === S.me ? w.ld : w.la)}</small></div></div>${weakest(f) ? btn('attack', `Attack the weakest place: ${esc(E.P(weakest(f)[0])[0])}`, weakest(f)[0], 'go') : ''}${bombB(f)}<p>Or choose yourself (defenders are shown next to it):</p><div class="row">${T.map(([p, n]) => [p, n, E.garrisonOf(p).men]).sort((a, b) => a[2] - b[2]).slice(0, 14).map(([p, n, m]) => btn('attack', `${esc(n)}${E.capOf(f) === p ? ' (capital)' : ''}: ${num(m)}`, p)).join('') || '<small>No province within reach. You need ships to attack by sea.</small>'}</div>${(() => { const c = E.cede(f).length; return c ? btn('demand', c >= L.length ? 'Demand full surrender' : `Demand peace: ${PL(c, 'provinces')} go to you`, f, 'go') : '<small>As the enemy weakens it will give land for peace: its power must be below 70% of yours.</small>'; })()}${spP(f)}${(() => { const v = E.vasInfo(f); return v.no ? `<small>Tribute: ${v.no}.</small>` : btn('vas', `Tribute and peace, +${usd(v.pay)} a week`, f, 'go'); })()}${btn('peace', x.ok ? `Make peace${x.pay ? ', ' + usd(x.pay) : ''}` : 'The enemy does not agree to peace', f, '', !x.ok)}</div>`; }).join('') : ''}
    ${hitT()}${autoT()}
    ${rebT()}
    ${ws.length ? '' : `<div><h3>Who can I attack?</h3>${E.neighbors(S.me).filter(o => !E.allied(o, S.me)).map(o => [o, weakest(o)]).filter(x => x[1]).sort((a, b) => a[1][1] - b[1][1]).slice(0, 8).map(([o, [p, g]]) => { const [t, c] = odds(myS(p) / g); return `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Its weakest province: ${esc(E.P(p)[0])}, ${PL(num(E.garrisonOf(p).men), 'troops')}. <span class="${c}">${t.split(',')[0]}</span></small></div>${btn('attack', 'Attack', p)}</div>`; }).join('') || '<p>There is no neighbour you can attack.</p>'}</div>`}
    ${allyT()}
    ${vasT()}
    <div><h3>Defence</h3><small>In a fortified province you dig more trenches and lose fewer troops. The enemy attacks weak provinces first. The price next to it is for the next fortification level.</small>${E.frontier().sort((a, b) => (S.forts[a] || 0) - (S.forts[b] || 0) || E.SC.pp[b] - E.SC.pp[a]).slice(0, 8).map(p => `<div class="item"><div><h3>${esc(E.P(p)[0])}</h3><small>Fortification ${S.forts[p] || 0} / 5, troops ${num(E.pool(p).men)}</small></div><div class="row">${btn('mto', 'Troops', p)}${btn('fort', (S.forts[p] || 0) >= 5 ? 'Full' : usd(E.fortCost(p)), p, '', (S.forts[p] || 0) >= 5 || S.m.cash < E.fortCost(p))}</div></div>`).join('') || '<p>You have no dangerous borders.</p>'}</div>
    <small>A country does not surrender at once when its capital falls: it moves the capital and keeps fighting. It surrenders when you take about 80% of its provinces.</small>${oth.length ? `<div><h3>Other wars</h3>${tbl(oth.map(w => [esc(E.nm(w.a)) + ' — ' + esc(E.nm(w.d)), w.w + ' weeks']))}</div>` : ''}<div><h3>Chronicle</h3>${tbl(S.news.slice(0, 20).map(n => [esc(n[1]), `<small>Week ${n[0]}</small>`]))}</div>`;
  },
  prov() {
    if (sel < 0) return V.war(); const p = E.P(sel), o = S.own[sel], q = E.SC.pol[o], BI = { field: 'plains', steppe: 'steppe', desert: 'desert', snow: 'snowy', mount: 'mountains', jungle: 'jungle' }[E.biome(sel)], lv = S.dev[sel] || 0;
    const seg = `<div class="seg">${btn('pv', 'Country and army', 'land', pv === 'land' ? 'on' : '')}${btn('pv', 'Province', 'prov', pv === 'land' ? '' : 'on')}</div>`; if (pv === 'land') return seg + land(o);
    let h = seg + `<div><h2>${esc(p[0])}</h2><p class="dim">${esc(E.nm(o))}${E.capOf(o) === sel || (o === S.me && E.caps().includes(sel)) ? ', capital' : ''}. Terrain: ${BI}</p></div>${kv([['population', num(E.popP(sel))], ['GDP', usd(E.pgdp(sel))]])}`;
    if (o === S.me) return h + `${E.SC.own[sel] !== S.me ? `<p>Conquered province: ${nf((S.integ[sel] ?? .3) * 100)}% of its economy works for you.</p>` : ''}${S.rb[sel] ? `<div class="quest"><h3>${E.rebSt(sel).arm ? 'Armed revolt!' : 'People are protesting!'}</h3><span>${rebWhat(E.rebSt(sel))}</span>${btn('rbo', 'Solve', sel, 'go')}</div>` : ''}<div class="item"><div><h3>Investment in GDP</h3><small>${E.giB(sel) > .004 ? `Grown by +${nf(E.giB(sel) * 100)}% so far` : 'Makes the economy of this province grow for good'}</small></div>${btn('gpt', 'Invest money', sel)}</div>${hitB(sel)}${depB(sel)}${stationed(sel)}${S.au?.[sel] ? `<div class="item"><div><h3>Autonomous province</h3><small>Its income is 40% lower and revolts are very rare. If you cancel it, people may protest</small></div>${btn('auf', 'Cancel', sel)}</div>` : ''}${S.tx?.[sel] > S.week ? `<small>The tax cut lasts ${S.tx[sel] - S.week} more weeks, income is halved.</small>` : ''}${riskT(sel)}${capT(sel)}${sitesT(sel)}<div class="item"><div><h3>Development, level ${lv}</h3><small>Each level raises the province's GDP by 6%</small></div>${btn('dev', lv >= 8 ? 'Full' : usd(E.devCost(sel)), sel, '', lv >= 8 || S.m.cash < E.devCost(sel))}</div><div class="item"><div><h3>Fortification, level ${S.forts[sel] || 0} / 5</h3><small>+1 trench and fewer losses when defending this province</small></div>${btn('fort', (S.forts[sel] || 0) >= 5 ? 'Full' : usd(E.fortCost(sel)), sel, '', (S.forts[sel] || 0) >= 5 || S.m.cash < E.fortCost(sel))}</div>${btn('from', 'Recruit troops here', sel)}`;
    const w = E.warWith(S.me, o), no = E.canAttack(sel), g = E.garrisonOf(sel), nb = E.capOf(o) === sel ? E.nukeBlock(o) : 0;
    return h + `<div><h3>Defence of the province</h3>${tbl([['Troops stationed here', num(g.here)], ['Coming to help if attacked', num(g.men - g.here)], ['Defenders in total', num(g.men)], ...Object.entries(g.eq).map(([k, n]) => [TYPES[k].name, nf(n)]), ['Quality', `${nf(g.q * 100)}% (you ${nf(E.quality() * 100)}%)`], ...(g.h ? [['Allies that help it', g.h]] : [])])}</div>
    ${nb ? `<p class="bad">This is the capital of a nuclear state. You need ${nf(nb)} SAM systems to take it, otherwise victory will end in a forced peace.</p>` : ''}${(m => m ? `<div class="quest"><h3>The enemy is gathering troops here</h3><div class="bar"><i style="width:${nf(m.g * 100)}%"></i></div><span>${m.w > 0 ? `It will be ready in ${PL(m.w, 'weeks')}. Attack fast, later it will be hard to win.` : 'The troops are gathered. This place is very strong, but its other provinces are weaker: strike there.'}</span></div>` : '')(E.massed(sel))}${btn('attack', w ? 'Attack' : 'Declare war and attack', sel, 'go', !!no)}${no ? `<small>${no}.</small>` : ''}${warB(o)}${hitB(sel)}${E.year() >= 1805 ? btn('bmo', 'Strike from afar (missile, bomb)', sel, '', E.bombNo(sel)) : ''}${S.bm?.[sel] ? `<small class="good">After the strikes its defence is ${nf(S.bm[sel] * 100)}% weaker.</small>` : ''}
    ${rels(o)}`;
  },
  world() {
    const sh = E.share() * 100;
    return `${wdS()}<div><h2>World</h2><h3>State ${E.EL()}</h3><p>${S.over === 'won' ? 'You have completed this state.' : `To complete it, take half of the world's power or half of the provinces. Power: ${nf(sh, 1)}%, provinces: ${nf(E.provs(S.me).length / S.own.length * 100, 1)}%.`}</p><div class="bar"><i style="width:${Math.min(100, E.goal() * 200)}%"></i></div>${S.over === 'won' ? btn('nst', `Next: state ${E.EL() + 1}`, E.EL() + 1, 'go') : ''}</div>${newsT()}<label class="f" for="wq">Search country or province<input id="wq" type="search" value="${esc(wq)}" placeholder="For example: Ganja, Tehran, Russia"></label><div class="chips" id="wc" ${wq.trim() ? 'hidden' : ''}>${[['pw', 'Power'], ['men', 'Troops'], ...Object.entries(CATS).filter(([c]) => c !== 'inf' && E.types(E.year()).some(k => TYPES[k].cat === c))].map(([k, n]) => btn('ws', n, k, ws === k ? 'on' : '')).join('')}</div><div class="list" id="wl">${wlist()}</div>`;
  },
  fight: () => wdS() + fightTab(), live: () => liveT()
};
/* əyalətlər: hər biri ayrı dünyadır, əvvəlkini bitirəndə növbəti açılır, rəqiblər hər dəfə güclüdür */
let elP = 0; const ELY = [2026, 1530, 1914, 1783, 1200, 1938, -323, 1650];
const elMax = () => Math.max(1, +store.el || 1, ...store.slots.map(s => (+s.el || 1) + (s.over === 'won' ? 1 : 0)));
const elT = () => { const m = elMax(); elP = clamp(elP || m, 1, m); return `<div><h3>State</h3><div class="chips">${Array.from({ length: m }, (_, i) => btn('el', `State ${i + 1}`, i + 1, elP === i + 1 ? 'on' : '')).join('')}${btn('el', `State ${m + 1}`, m + 1, '', `First complete state ${m}: take half of the world`)}</div><small>${elP > 1 ? `In this state rivals start ${nf(25 * (elP - 1))}% stronger and grow faster. ` : ''}Each state is a separate world with its own online players.</small></div>`; };
const ages = (a, b, v) => Array.from({ length: b - a + 1 }, (_, i) => `<option ${a + i === v ? 'selected' : ''}>${a + i}</option>`).join('');
const plist = (sc, l) => { const q = query.toLocaleLowerCase('az'); return l.map((x, n) => [...x, n]).filter(x => q ? sc.pol[x[0]].name.toLocaleLowerCase('az').includes(q) : !sc.pol[x[0]].tribe).slice(0, q ? 25 : 14).map(x => `<button data-a="pick" data-v="${x[0]}"><span>${x[2] + 1}. ${esc(sc.pol[x[0]].name)}</span><b>${pw(x[1])}</b></button>`).join('') || '<p>There is no such country in this year.</p>'; };
const TABS = () => S ? [['me', 'Country'], ['men', 'Troops'], ['eq', 'Equipment'], ['war', 'War'], ['world', 'World, battle'], ['live', 'Live game']] : [['new', 'Campaign'], ['fight', 'Battle'], ['live', 'Live game']];
// Dünya və Döyüş bir bölmədir, üstdəki iki düymə ilə dəyişir
const wdS = () => S ? `<div class="seg">${btn('tab', 'World', 'world', tab === 'world' ? 'on' : '')}${btn('tab', 'Battle', 'fight', tab === 'fight' ? 'on' : '')}</div>` : '';
let pnH = '';
function render(force) {
  if (!ready) return; if (force === 1) setBig(false); head(); guide(); const p = $('panel'), a = document.activeElement; if (!force && busy) { owed = 1; return; } if (!force && a && p.contains(a) && /INPUT|SELECT/.test(a.tagName) && a.type !== 'range') return; owed = 0;
  if (!S && tab !== 'fight' && tab !== 'live') tab = 'new'; const y = p.scrollTop, id = a?.id, op = [...p.querySelectorAll('details[open]')].map(d => d.id); const H = (pk && S ? `<div class="quest"><h3>Where should the troops go?</h3><span>Tap one of your own provinces on the map.</span>${btn('mstop', 'Cancel')}</div>` : '') + V[tab](); if (!force && H === pnH && p.firstChild) return; pnH = H; p.innerHTML = H; for (const i of op) if (i && $(i)) $(i).open = true; p.scrollTop = force === 1 ? 0 : y; if (id && p.contains($(id))) $(id).focus({ preventScroll: true });
  if (glow) glowOn(); const T = TABS(); $('tabs').style.gridTemplateColumns = `repeat(${T.length},1fr)`; $('tabs').innerHTML = T.map(([k, l]) => `<button data-a="tabp" data-v="${k}" aria-pressed="${tab === k || (k === 'world' && tab === 'fight')}">${l}${k === 'war' && S && E.myWars().length ? ' •' : ''}</button>`).join('');
}
const autoStep = k => k === 'men' ? Math.max(10, Math.round(E.SC.pol[S.me].mil * .001 / 10) * 10) : Math.max(1, Math.round(E.SC.pol[S.me].val * .0015 / E.price(k)));
function setYear(y) { y = Math.round(y) || 1; NY = clamp(y, -500, 2026); const sc = E.scenario(NY), az = sc.own[E.provsAZ ??= shp.findIndex((_, i) => E.P(i)[1] === 'AZE' && E.P(i)[7])]; pick = az; ownDirty = dirty = true; focus(pick); render(2); }

const act = {
  mto(v) { mvd = { f: -1, t: +v, men: 0, eq: {} }; moveD(); }, mfrom(v) { mvd = { f: +v, t: +v < 0 ? (S.own[sel] === S.me ? sel : E.frontier()[0] ?? E.provs(S.me)[0]) : -1, men: 0, eq: {} }; moveD(); },
  mall(v) { const s = E.pool(mvd.f); mvd.men = Math.floor(s.men * v / 100); mvd.eq = {}; for (const k in s.eq) mvd.eq[k] = Math.floor(s.eq[k] * v / 100); moveD(); }, mpick() { pk = 't'; closeD(); render(1); }, mstop() { pk = ''; mvd = null; render(1); },
  msend() { const M = mvd, e = E.move(M.f, M.t, M.men, M.eq); if (e) return toast(e, 1); mvd = null; closeD(); dirty = true; did('', `Troops set out: ${pnm(M.t)}`); },
  tab(v) { tab = v; dirty = true; render(1); }, year: v => setYear(+v), pick(v) { pick = +v; ownDirty = dirty = true; focus(pick); render(1); }, pv(v) { pv = v; dirty = true; render(1); }, ws(v) { ws = v; render(); }, wall() { wall = 1; render(); }, help() { dialog(act_help); }, see(v) { const c = E.capOf(v); sel = S.own[c] === +v ? c : E.provs(+v)[0]; pv = 'land'; focus(+v); tab = 'prov'; render(1); }, close() { closeD(); if (S && prep?.att && spd0) { spd = spd0; spd0 = 0; last = performance.now(); } prep = null; mvd = null; render(); },
  el(v) { elP = clamp(+v, 1, elMax()); render(1); }, nst(v) { const n = clamp(+v, 1, elMax()); act.menu(); elP = n; NY = ELY[(n - 1) % ELY.length]; mode = 0; setYear(NY); render(1); $('newk').scrollIntoView(); toast(`State ${n}: choose your country`); },
  seep(v) { sel = +v; pv = 'prov'; tab = 'prov'; const s = shp[sel]; view.x = s.c[0]; view.y = s.c[1]; view.k = clamp(Math.min(vw / (s.b[2] - s.b[0]), vh / (s.b[3] - s.b[1])) * .22, 4, 15); fit(); dirty = true; render(1); },
  dnm() { dialog(`<h2>Name of the state</h2><label class="f">New name (up to 24 letters)<input type="text" id="dni" maxlength="24" value="${esc(S.nm || '')}" placeholder="${esc(E.nm(S.me))}" autocomplete="off"></label><div class="row">${btn('dns', 'Save', '', 'go gr')}${S.nm ? btn('dnr', 'Previous name', '', 'gr') : ''}${btn('close', 'Close', '', 'gr')}</div>`); $('dni').focus(); },
  dns() { const v = $('dni').value; if (!v.trim()) return toast('Type a name', 1); const e = E.rename(v); dirty = true; if (!e) closeD(); did(e, `The name of your state: ${E.nm(S.me)}`); }, dnr() { E.rename(''); dirty = true; closeD(); did('', `The name of your state: ${E.nm(S.me)}`); },
  begin() { elP = clamp(elP, 1, elMax()); S = mode ? E.start(NY, pick, regA(), elP) : E.start(NY, pick, undefined, elP); S.m.cash *= 1 + Math.min(.5, store.xp * .05); { const e = mode && dn0.trim() ? E.rename(dn0) : ''; if (e) setTimeout(() => toast(e, 1), 50); dn0 = ''; } store.cur = 'k' + Date.now(); tab = 'me'; sel = -1; spd = 1; ownDirty = dirty = true; save(1); size(); focus(S.me); render(1); toast(`${E.nm(S.me)}, ${ys(NY)}${elP > 1 ? `, state ${elP}` : ''}. Good luck!`); if (!store.hlp) { store.hlp = 1; persist(); act.help(); } },
  open: v => open(v), del(v) { const s = store.slots.find(s => s.id === v); dialog(`<h2>Delete the campaign?</h2><p>${esc(sname(s))}, ${ys(s.y)}. This cannot be undone.</p><div class="row">${btn('del2', 'Delete', v, 'go')}${btn('close', 'Keep')}</div>`); }, del2(v) { store.slots = store.slots.filter(s => s.id !== v); store.del[v] = 1; if (store.cur === v) store.cur = null; persist(1); act.close(); render(1); },
  async gin() { const e = await Net.login(); if (e) toast(e, 1); else toast('You are signed in'); render(1); }, async gout() { if (S) save(1); await Net.logout(); toast('You signed out. The game stays on this device'); },
  /* telefona yükləmə: düymə hazır olan kimi canlanır, olmasa brauzerə uyğun addımlar */
  async inst() {
    const A = typeof App !== 'undefined' && App.can() ? App : null; if (A?.ready()) return void A.install(); const url = await playUrl(), k = A ? A.kind() : 'claude';
    const steps = { claude: ['Send the link below to your phone (WhatsApp, e-mail).', 'Open the link on the phone in Chrome (Android) or Safari (iPhone).', 'In the game press “Install on phone”.'], webview: ['This page is open inside another app and cannot be installed from here.', 'Open it in Chrome with the button below, or copy the link and paste it into a browser.', 'There press “Install on phone”.'], ios: ['In Safari press “Share” at the bottom (a square with an arrow up).', 'Scroll the list down and choose “Add to Home Screen”.', 'Press “Add” at the top.', 'The app has its own memory: move your campaign with “Continue elsewhere”.'], android: ['If the button above is not active yet, play for 30 seconds and press again.', 'Or open the browser menu (⋮).', 'Choose “Add to Home screen” or “Install app”, then press “Install”.'], desk: ['This is a computer. To install on a phone, send the link to your phone and open it there.', 'To install on the computer, press the install icon at the right of the address bar in Chrome or Edge.'] }[k];
    dialog(`<h2>Installing on the phone</h2>${A ? `<div id="insb">${btn('inst2', 'Install now', '', 'go', 'The browser is not ready yet: follow the steps below')}</div>` : ''}<ol class="steps">${steps.map(x => `<li>${x}</li>`).join('')}</ol><div class="row">${k === 'webview' && /Android/.test(navigator.userAgent) ? `<a class="lnk go" href="intent://${esc(HOME.slice(8))}#Intent;scheme=https;package=com.android.chrome;end">Open in Chrome</a>` : ''}${k === 'ios' || k === 'android' ? '' : btn('xsend', 'Send link', '', 'go')}${btn('xlink', 'Copy link')}${btn('close', 'Close')}</div>${linkT(url)}`);
  }, inst2() { closeD(); App.install(); },
  async xcp() { const url = await playUrl(); let c = ''; try { c = store.slots.length ? await xOut() : ''; } catch { }
    dialog(`<h2>Continue elsewhere</h2>${S ? `<p><b>${esc(sname(S))}</b> is saved inside this link. Open the link on any phone or browser and the game goes on from where you left.</p><div class="row"><a class="lnk go" target="_blank" rel="noopener" href="${esc(url)}">Open in browser</a>${btn('xsend', 'Send to phone', '', 'go')}${btn('xlink', 'Copy link')}</div>${linkT(url)}<small>The link keeps the current state. If you play more later, send it again.</small>` : '<p>To move one campaign with a link, open it first. To move all of them at once, use the code below.</p>'}
    <details ${S ? '' : 'open'}><summary>All campaigns, by code</summary><div style="display:grid;gap:10px">${c ? `<label class="f">Code of this device<textarea id="xo" rows="3" readonly>${esc(c)}</textarea></label><div class="row">${btn('xc', 'Copy code')}</div>` : ''}<label class="f">Code or link from another device<textarea id="xi" rows="3" placeholder="Paste the code or link here"></textarea></label><div class="row">${btn('xp', 'Load campaigns')}</div></div></details><div class="row">${btn('close', 'Close')}</div>`); },
  async xsend() { const u = $('xu').value; if (navigator.share) try { return await navigator.share({ title: 'Map of Fate', url: u }); } catch (e) { if (e.name === 'AbortError') return; } act.xlink('Link copied. Now send it to yourself in a message'); },
  async xlink(t) { copyF($('xu'), t || 'Link copied'); },
  xc() { copyF($('xo'), 'Code copied'); },
  async xp() { try { const n = await xIn($('xi').value); if (S) save(); S = null; store.cur = null; persist(); closeD(); tab = 'new'; spd = 0; ownDirty = dirty = true; size(); render(1); toast(n ? `${PL(n, 'campaigns')} loaded` : 'These campaigns are already here'); } catch { toast('The code is wrong or was not copied fully', 1); } },
  mcap: v => did(E.moveCap(+v), 'The capital is moving, ready in 4 weeks'), capa: v => did(E.addCap(+v), `${E.P(+v)[0]} will be a capital in 4 weeks`), capm: v => did(E.mainCap(+v), 'The main capital has changed'), capd: v => did(E.dropCap(+v), 'Capital status removed'), mode(v) { mode = +v; dirty = true; render(1); }, merc(v) { const n = +v; did(E.merc(n), `${PL(num(n), 'mercenaries')} arrive in 1 week`); }, rset(v) { const r = E.recruitInfo(F); F.n = Math.floor(Math.floor(Math.min(r.pool, Math.max(0, S.m.cash) / r.cost)) * v); render(); },
  rise(v) { open(v); dialog(`<h2>${esc(E.nm(S.me))}</h2>${lostT()}${btn('menu', 'Back')}`); }, reborn(v) { const e = E.reborn(+$('rbp').value, +v); if (e) return toast(e, 1); closeD(); tab = 'me'; sel = -1; spd = 0; F.reg = -1; F.n = 0; ownDirty = dirty = true; save(1); size(); focus(S.me); render(1); toast(`${E.nm(S.me)} is independent. Nobody attacks for the first 20 weeks`); },
  menu() { save(1); S = null; pk = ''; mvd = null; E.close(); store.cur = null; persist(); spd = 0; sel = -1; tab = 'new'; closeD(); ownDirty = dirty = true; size(); render(1); },
  hold() { if (spd || spd0) spd = spd0 = 0; else if (prep || FB?.mode === 'war') spd0 = spdL; else spd = spdL; if ($('hold')) $('hold').innerHTML = holdT(); },
  pp() { act.spd(spd ? 0 : spdL); }, spd(v) { spd = +v; if (spd) store.sp = spdL = spd; spd0 = 0; last = performance.now(); if (S.ev && spd && !holdOn()) raid(); render(); }, calm() { S.calm = !S.calm; did(); }, take() { const r = rewards(); if (!(r.cash > 0)) return toast('No reward is ready yet'); S.m.cash += r.n * qGain(); S.m.quest += r.n; if (r.box) E.boxTake(); did('', `+${usd(r.cash)} went to the treasury`); }, gd() { store.gd = store.gd === 0 ? 1 : 0; persist(); render(); size(); },
  wdc(v) { const e = E.warNo(+v); if (e) return toast(e, 1); wdD(+v); }, wdy(v) { const e = E.warGo(+v); act.bmc(); if (!e) { Snd.play('horn'); wdq = ''; ownDirty = dirty = true; } did(e); },
  bmc() { closeD(); if (spd0) { spd = spd0; spd0 = 0; last = performance.now(); } }, htg2(v) { closeD(); act.htg(v); },
  dpm(v) { const e = E.depMove(+v); dirty = true; did(e, `Equipment set out for ${E.P(+v)[0]}${S.dmv ? `, ${PL(S.dmv.w, 'weeks')}` : ''}`); }, dps(v) { did(E.shelter(+v), 'The shelter is stronger'); }, dpv() { safM = safM ? 0 : 1; dirty = true; render(); if (safM) { focus(S.me); if (getComputedStyle($('zbig')).display !== 'none') setBig(true); toast('Green places are safe for equipment. Tap a province and move the base there'); } },
  htg(v) { sel = +v; pv = 'prov'; tab = 'prov'; const c = shp[sel].c; view.x = c[0]; view.y = c[1]; view.k = Math.max(view.k, 6); fit(); dirty = true; render(1); },
  bmo(v) { const p = +v, no = E.bombNo(p); if (no) return toast(no, 1); if (spd) spd0 = spd; spd = 0; bq = { p, tg: bq?.tg || 'men', eq: bombAll(p) }; bombD(); }, bmt(v) { bq.tg = v; bombD(); }, adf() { S.ad = holdOn() ? 0 : 1; did('', S.ad ? 'When attacked, the country will defend itself' : 'You will be asked at every attack'); if (S.ev && !S.ad) raid(); }, aab() { (S.aa ??= {}).b = S.aa.b ? 0 : 1; did(); },
  bmg() { const r = E.bomb(bq.p, bq.eq, bq.tg); if (r.no) return toast(r.no, 1); closeD(); const c = shp[r.p].c; view.x = c[0]; view.y = c[1]; fit(); dirty = true; shoot(r.from, r.p, Object.values(r.eq).reduce((a, b) => a + b, 0), hasP(r.eq)); did(); const own0 = S; setTimeout(() => { if (S !== own0 || !$('fight').hidden || !$('modal').hidden) return; bombRes(r); }, still ? 0 : 1900); },
  gvt(v) { const r = E.gvTake(+v); if (r.no) return toast(r.no, 1); if (r.up) { Snd.play('win'); if (spd) spd0 = spd; spd = 0; dialog(`<h2>Level ${r.up}!</h2><p class="good">Reward: +${usd(r.cash)}, army morale +5%.</p><p>${r.b > 0 ? `Rivals became ${nf(r.b * 100)}% stronger.` : 'Rivals have reached their limit and do not grow stronger.'} A rival that grows with you can be at most ${PL(nf(E.ceil(), 1), 'times')} stronger than you.</p>${btn('close', 'Continue', '', 'go')}`); } else Snd.play('coin'); did('', r.up ? '' : `Mission reward: +${usd(r.cash)}`); }, gvs(v) { did(E.gvSwap(+v), 'You got a new mission'); },
  lang(v) { v = typeof v === 'string' && v ? v : LANG === 'en' ? 'az' : 'en'; if (v === LANG) return; try { if (S) { save(1); sessionStorage.back = JSON.stringify({ id: store.cur, spd: 0, tab, sel, l: 1 }); } localStorage.setItem('taley-lang', v); } catch { return toast('The browser does not allow storage', 1); } location.reload(); },
  big() { setBig(!document.body.classList.contains('big')); render(); }, tabp(v) { if (v === 'world' && tab === 'fight') v = 'fight'; if (tab === v && !document.body.classList.contains('big') && getComputedStyle($('zbig')).display !== 'none') setBig(true); else act.tab(v); },
  rbw(v) { const [p, k] = v.split(' '), r = E.rebWay(+p, k); if (r.no) return toast(r.no, 1); Snd.play(r.ok ? 'coin' : 'err'); did('', r.m); if (r.end) closeD(); else rebD(+p); }, auf(v) { did(E.auOff(+v), 'Autonomy was cancelled'); },
  rbo: v => rebD(+v), rbp(v) { const e = E.rebPolice(+v); did(e); if (!e) closeD(); }, rbc(v) { const e = E.rebPay(+v); did(e); if (!e) closeD(); }, aaw(v) { (S.aa ??= {}).w = +v; S.aa.no = ''; S.aa.at = 0; did('', +v ? 'Automatic attack is on. Run the time' : 'Automatic attack is off'); }, aar() { (S.aa ??= {}).r = S.aa.r ? 0 : 1; did(); },
  eqc(v) { eqc = v; render(1); }, bz(k) { bz = { k, o: how === 'buy' ? E.seller(k, sel1)?.o ?? -1 : -1, n: 1 }; shopR(); }, bzo(v) { bz.o = +v; shopR(); }, bzn(v) { bz.n = v === 'max' ? 1e9 : bz.n + +v; shopR(); },
  bzb() { const { k, o, n } = bz, e = o < 0 ? E.order(k, n) : E.importEq(k, n, o); did(e, `${TYPES[k].name}: ${nf(n)} × ${o < 0 ? 'sent to production' : `bought (${E.nm(o)})`}`); if (!e) { bz.n = 1; closeD(); } },
  mom(v) { const m = moms()[+v]; mode = 0; setYear(m.y); act.pick(m.i); toast(`${m.n}, ${ys(m.y)}`); },
  gshow(v) { eqc = ''; const [t, ...q] = v.split('|'); glow = { q: q.join('|'), t: performance.now() + 5000 }; tab = t; if (t === 'prov') { if (sel < 0 || own(sel) !== S.me) sel = E.capOf(S.me); pv = 'prov'; } dirty = true; render(1); const x = glowOn(); if (x) { x.closest('details')?.setAttribute('open', ''); x.scrollIntoView({ block: 'center' }); } else toast('There is no suitable choice for this now, wait a little'); setTimeout(glowOn, 5100); },
  site(v) { const [p, k] = v.split(' '), e = E.site(+p, k, cityN); if (!e && k === 'seh') cityN = ''; dirty = true; did(e, 'Construction started'); }, sbulk() { const r = E.siteBulk(); did(r.n ? '' : 'Not enough money', `${PL(r.n, 'sites')} are being built, ${usd(r.c)} spent`); }, levy: () => did(E.levy(), 'The tax was collected'),
  build: v => did(E.build(v)), advert: () => did(E.advert(), 'The campaign started'), loan: v => did(E.loan(v * E.loanMax() / 4)), dev: v => did(E.develop(+v)), fort: v => did(E.fortify(+v), 'The fortification was strengthened'), from(v) { F.reg = +v; F.n = 0; tab = 'men'; render(1); },
  recruit() { const n = F.n; F.n = 0; did(E.recruit(F, n), `${PL(num(n), 'recruits')} sent to training`); }, dismiss() { E.dismiss(Math.round(S.m.men * .1)); did(); },
  how(v) { how = v; render(); }, eq(v) { const [k, n] = v.split(' '); if (how === 'buy') { const x = E.seller(k, sel1); return did(E.importEq(k, +n, sel1), x && `${TYPES[k].name}: ${nf(+n)} pcs, ${E.nm(x.o)}, arrives in ${PL(x.w, 'weeks')}`); } did(E.order(k, +n, how)); }, fix: v => did(E.repair(v), 'Sent to repair, ready in 2 weeks'), fixall() { let e = ''; for (const k in S.m.inv) if (S.m.inv[k].d) e = E.repair(k); did(e, 'Sent to repair'); }, sell(v) { const n = Math.max(1, Math.round(S.m.inv[v].n * .1)); E.sell(v, n); did('', `${nf(n)} sold`); }, modern: v => did(E.modern(v)),
  auto(v) { const [k, d] = v.split(' '); S.m.auto[k] = Math.max(0, (S.m.auto[k] || 0) + d * autoStep(k)); did(); },
  vas(v) { const e = E.vassal(+v); ownDirty = dirty = true; if (!e) Snd.play('win'); did(e, `${E.nm(+v)} now pays you tribute`); }, vrate(v) { const [o, i] = v.split(' ').map(Number); did(E.vasRate(o, i), 'The tribute was changed'); }, vfree(v) { did(E.vasFree(+v)); ownDirty = dirty = true; },
  nwo() { nwO = nwO ? 0 : 1; render(); }, iva(v) { ivA = +v; render(); }, gdi() { const p = E.gdpTo(), a = E.gdp(), e = E.gdpInvest(p, ivC()); did(e, `${p >= 0 ? E.P(p)[0] : 'Whole country'}: GDP grew by +${usd(E.gdp() - a)} a year`); }, gpt(v) { S.m.gp = +v; tab = 'me'; render(1); $('gdpi').scrollIntoView({ block: 'center' }); }, inv(k) { did(E.invest(k, Math.max(0, S.m.cash) * ivA / 100), `Money invested in ${E.FD[k]}`); },
  ivw(k) { const v = S.m.iv?.[k] || 0, L = [0, 10, 25, 50], n = L[(L.indexOf(v) + 1) % 4] || 0; E.investAuto(k, n); const r = S.m.iv[k]; if (n && r < n) { E.investAuto(k, 0); toast('The total cannot be over 100%: lower another field', 1); } save(); render(); },
  dmo() { // düşmənin xərac tələbi
    const d = S.dm; if (!d) return; dmSeen = d.o + '_' + d.t; Snd.play('horn'); const w = E.warWith(d.o, S.me);
    dialog(`<h2>${esc(E.nm(d.o))} ${d.up ? 'raises the tribute' : 'demands tribute from you'}</h2><div class="duel"><div><span class="big">${pw(E.power(S.me))}</span><br><small>you</small></div><small>power</small><div><span class="big">${pw(E.power(d.o))}</span><br><small>${esc(E.nm(d.o))}</small></div></div>
    <p>It asks for: <b>${usd(E.dmPay())} a week</b> (${nf(d.r * 100)}% of your military budget).</p><p><b>If you pay:</b> ${w ? 'the war ends at once, ' : ''}it will leave your land alone, and others will attack you less too.</p><p><b>If you do not pay:</b> it will attack to conquer you.</p><small>When you are 10% stronger than it, you can stop the tribute without war. The amount changes with your budget.</small>
    <div class="row">${btn('dmy', 'I will pay', '', 'gr')}${btn('dmn', 'No, I will fight', '', 'go gr')}</div>${btn('close', 'I will answer later')}`); },
  dmy() { closeD(); ownDirty = dirty = true; did(E.dmYes(), 'You agreed: it will leave your land alone'); }, dmn() { closeD(); ownDirty = dirty = true; did(E.dmNo(), 'You refused the demand: prepare for an attack'); },
  twt() { ownDirty = dirty = true; did(E.twnTake(), 'The settlement joined you'); }, lst() { lordD(); }, lsb() { const e = E.lordBuy(); if (!e) { act.bmc(); Snd.play('coin'); } ownDirty = dirty = true; did(e, 'The tribute is cancelled, you have peace for 40 weeks'); },
  lsy() { act.bmc(); ownDirty = dirty = true; const f = E.lordFree(); did(E.lordStop(), f ? 'You are independent now' : 'The tribute stopped: prepare for an attack'); }, ofy() { offT(); ownDirty = dirty = true; did(E.ofYes(), 'The offer was accepted'); }, ofn() { offT(); did(E.ofNo(), 'You refused the offer'); },
  env: v => did(E.envoy(+v), 'The envoy set out'), aid: v => did(E.aid(+v), 'Relations improved'), trade: v => did(E.trade(+v)), pact(v) { const had = S.pacts.includes(+v); did(E.pact(+v), had ? 'The alliance was broken' : `Alliance formed with ${E.nm(+v)}`); ownDirty = dirty = true; }, peace(v) { did(E.peace(+v)); dirty = true; }, demand(v) { const e = E.demand(+v); ownDirty = dirty = true; if (!e) Snd.play('win'); did(e); if (!finish() && !e && !S.p[+v].alive) { if (spd) spd0 = spd; spd = 0; dialog(`<h2>${esc(E.nm(+v))} surrendered!</h2>${spT(S.sp)}<div class="row">${btn('bmc', 'Continue', '', 'go')}</div>`); } }, snd() { Snd.toggle(); sndB(); render(); }, mus() { Snd.toggleMus(); render(); }, ar() { S.m.ar = S.m.ar === 0 ? 1 : 0; did(); }, raid: () => raid(), attack: v => prepare(+v)
};
document.addEventListener('click', e => { // pəncərə barmağın altında açılıbsa: Dur-a basılıbsa vaxtı saxla, qalan düymələrə keçirmə
  if (!$('modal').hidden && performance.now() - autoAt < 450) { e.stopPropagation(); e.preventDefault(); const r = $('play').getBoundingClientRect(); if ((spd || spd0) && e.clientX >= r.left - 12 && e.clientX <= r.right + 12 && e.clientY >= r.top - 12 && e.clientY <= r.bottom + 12) act.hold(); return; }
  const b = e.target.closest('[data-a]'); if (b && off(b)) return toast(b.dataset.why || whyOff(b.dataset.a, b.dataset.v), 1); if (b) { const a = b.dataset.a; Snd.play(['aid', 'trade', 'eq', 'advert', 'loan', 'levy', 'take', 'modern', 'sell', 'abuy', 'fixall', 'fix'].includes(a) ? 'coin' : ['site', 'sbulk', 'build', 'dev', 'fort'].includes(a) ? 'build' : a === 'fgo' ? 'horn' : 'click'); act[a]?.(b.dataset.v); } });
// böyük «Dur / Davam» düyməsi: xəritədə və döyüşdə eynidir, klaviaturada boşluq düyməsi
const playB = (b, run) => { const h = run ? '<i>❚❚</i>Stop' : '<i>▶</i>Continue'; if (b.dataset.h !== h) { b.dataset.h = h; b.innerHTML = h; b.classList.toggle('stop', !run); } };
addEventListener('keydown', e => { if (e.code !== 'Space' || e.repeat || /INPUT|SELECT|TEXTAREA|SUMMARY/.test(e.target.tagName) || !$('modal').hidden) return; const b = $('fight').hidden ? $('play') : $('fplay'); if (b.hidden || b.parentNode.hidden) return; e.preventDefault(); e.target.blur?.(); b.click(); });
const sndB = () => document.querySelectorAll('.snd').forEach(b => b.classList.toggle('off', !Snd.on));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('modal').hidden) $('modal').querySelector('[data-a=close],[data-a=fstay]')?.click(); });
document.addEventListener('input', e => {
  const t = e.target; if (t.id === 'q') { query = t.value; const sc = E.scenario(NY); $('ql').innerHTML = plist(sc, sc.pol.map((q, i) => [i, E.scPower(sc, i)]).sort((a, b) => b[1] - a[1])); }
  if (t.dataset.mv && mvd) { const k = t.dataset.mv, v = clamp(Math.floor(+t.value || 0), 0, +t.max); if (k === 'men') mvd.men = v; else mvd.eq[k] = v; for (const x of $('modal').querySelectorAll(`[data-mv="${k}"]`)) if (x !== t) x.value = v; else if (+t.value > +t.max) t.value = v; }
  if (t.id === 'wq') { wq = t.value; $('wc').hidden = !!wq.trim(); $('wl').innerHTML = wlist(); }
  if (t.id === 'share') { S.m.share = +t.value; t.parentNode.querySelector('h3').textContent = `Military budget: ${nf(+t.value, 1)}% of GDP`; head(); }
  if (t.id === 'rn' || t.id === 'rnn') { F.n = clamp(Math.floor(+t.value) || 0, 0, +$('rn').max); $('rnl').textContent = rlab(E.recruitInfo(F)); $(t.id === 'rn' ? 'rnn' : 'rn').value = F.n; }
});
document.addEventListener('change', e => {
  const t = e.target; if (t.id === 'rnn') { t.blur(); return render(2); } if (t.id === 'bzi') { bz.n = +t.value; return shopR(); } if (t.id === 'slr') { sel1 = +t.value; t.blur(); return render(2); } if (t.id === 'tws') { twS = +t.value; t.blur(); dirty = true; return render(2); } if (t.id === 'rgp') { regP = +t.value; t.blur(); dirty = true; return render(2); } if (mvd && (t.id === 'mvf' || t.id === 'mvt')) { mvd[t.id === 'mvf' ? 'f' : 't'] = +t.value; return moveD(); } if (t.dataset.f) { F[t.dataset.f] = +t.value; F.n = 0; t.blur(); render(2); } if (t.id === 'yr' || t.id === 'yera') { const y = Math.abs(+$('yr').value) * +$('yera').value; t.blur(); setYear(y); } if (t.type === 'range' && S) { save(); render(); }
});
document.addEventListener('pointerdown', () => busy = true, true); document.addEventListener('click', () => busy = false, true); // basma bitib: əməliyyat ekranı dərhal çəksin
 for (const v of ['pointerup', 'pointercancel']) document.addEventListener(v, () => setTimeout(() => { busy = false; if (owed) render(); else if (S) guide(); }, 60), true);
let dmSeen = '';
function step() {
  const o = S.own.slice(); E.tick(); if (S.own.some((v, i) => v !== o[i])) ownDirty = dirty = true; else if (mapSig() !== sig0) dirty = true; if (S.week % 4 === 0) save(S.week % 12 === 0); if (S.ev && !holdOn()) { Snd.play('horn'); raid(); } else if (S.dm && dmSeen !== S.dm.o + '_' + S.dm.t) act.dmo(); else autoWar(1); weakShow(); bombShow(); finish(); if (!$('modal').hidden) autoAt = performance.now(); stepR();
}
// vaxt gedəndə panel saniyədə bir dəfə yenilənir; sürüşdürəndə və xəritə böyüdüləndə gözləyir
function stepR() { const n = performance.now(); if (!spd || (n - pnAt > 1000 && n - scAt > 500 && !document.body.classList.contains('big'))) { pnAt = n; render(); } else { head(); guide(); } }
function finish() { if (!S.over || S.seen) return false; S.seen = 1; if (S.over === 'won') spd0 = spd || spd0 || spdL; spd = 0; const w = S.over === 'won'; Snd.play(w ? 'win' : 'lose'); if (w) { store.wins++; store.xp += 2; store.el = Math.max(+store.el || 1, E.EL() + 1); } save(1); dialog(`<h2>${w ? `State ${E.EL()} is complete!` : 'Your state was defeated'}</h2><p>${w ? 'Half of the world is yours. In the next state rivals are stronger, but you also start with a 10% bigger budget.' : 'The stronger side won, but it is not over yet.'}</p>${w ? '' : lostT()}<div class="row">${w ? btn('bmc', 'Keep playing') : ''}${w ? btn('nst', `Next: state ${E.EL() + 1}`, E.EL() + 1, 'go') : btn('menu', 'New campaign')}</div>`); return true; }
let ferr = 0, evAt = 0, ovAt = 0, pnAt = 0, scAt = -1e9; $('panel').addEventListener('scroll', () => scAt = performance.now(), { passive: true });
function frame(t) {
  requestAnimationFrame(frame); try { draw1(t); } catch (e) { if (ferr++ < 3) console.error(e); } // bir səhv xəritəni söndürməsin
}
function draw1(t) {
  Snd.music($('fight').hidden ? (S ? 'map' : '') : FB?.b && !FB.b.win && !FB.deploy && !FB.pause ? 'war' : '');
  if (S) { playB($('play'), !!spd); for (const b of $('pace').querySelectorAll('[data-v]')) b.classList.toggle('on', spd === +b.dataset.v); } $('pace').hidden = !S || S.over === 'lost'; /* əyalət bitəndən sonra da oyun davam edir */ if (!$('modal').hidden || !$('fight').hidden) grace = t + 1500;
  evFrame(t - evAt); evAt = t; if (!$('fight').hidden) fightFrame(t); else { if (S && spd && $('modal').hidden && t > grace && !job && t - last > 1200 / (S.ev && tab === 'war' ? 1 : spd)) { last = t; step(); } mapStep(t); if (t - ovAt > 30 || sht.length || t - mvAt < 200) { ovAt = t; drawOver(t); } }
}
addEventListener('pagehide', () => S && save()); document.addEventListener('visibilitychange', () => { if (document.hidden && S) save(1); });
async function need(src, ok) { // fayl yüklənməyibsə, yenidən cəhd et
  for (let i = 0; !ok() && i < 4; i++) { await new Promise(r => setTimeout(r, i * 700)); await new Promise(r => { const s = document.createElement('script'); s.src = src + (i ? '?r=' + i : ''); s.onload = s.onerror = r; document.head.append(s); }); } if (!ok()) throw new Error(src);
}
async function boot() {
  await need('sound.js', () => typeof Snd !== 'undefined'); sndB(); await need('net.js', () => typeof Net !== 'undefined'); await need('battle.js', () => typeof Battle !== 'undefined'); await need('fight.js', () => typeof fightInit !== 'undefined'); await need('live.js', () => typeof liveT !== 'undefined');
  const get = async (u, w) => { const r = await fetch(u); if (!r.ok) throw r.status; const rd = r.body.getReader(), ch = []; let n = 0; for (; ;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; $('load').textContent = `${w}: ${nf(n / 1024)} KB`; } return JSON.parse(await new Blob(ch).text()); };
  const w = await get('world.json', 'Loading the map'), e = await get('eras.json', 'Loading history'), tw = await get('towns.json', 'Loading towns').catch(() => null); E.init(w, e, tw); buildMap(w); ready = true; $('load').hidden = true;
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.slots) store = { ...store, ...s }; } catch { } if (!store.slots.length) migrate();
  size(); const viaLink = await hashIn(); if (viaLink) dirty = true; else if (store.cur && store.slots.some(s => s.id === store.cur && s.over !== 'lost')) open(store.cur); else setYear(2026); document.fonts?.ready.then(() => dirty = true); fightInit(); requestAnimationFrame(frame);
  addEventListener('hashchange', hashIn);
  Net.on(w => { if (w === 'cloud') { cok = 0; cloudLoad().then(() => { render(); baseSync(); }); } else if (w === 'out') { cok = 0; baseOut(); render(); } else netEvent(); }); Net.init(); frGo();
}
new ResizeObserver(size).observe(st);
addEventListener('DOMContentLoaded', () => boot().catch(e => { console.error(e); $('load').textContent = 'The map did not load. Check the internet and reload the page.'; }));


/* fight.js */
// Döyüş ekranı: qüvvə seçimi, idarəetmə, kompüterə qarşı və onlayn
let FB = null; // {b, side, mode:'war'|'def'|'free'|'hist'|'host'|'guest', deploy, sp, pause, ...}
const fc = $('fc'), fx = fc.getContext('2d'), fv = { x: 800, y: 500, k: 1 }; let fw = 0, fh = 0, fsel = new Set(), fbox = null, boxMode = false, facc = 0, flast = 0, thinkAt = 0, sentAt = 0;
const inMod = () => $('modal').hidden === false;

/* ---------- hazırlıq ---------- */
let prep = null;
function prepare(p) { // hücum
  const no = E.canAttack(p); if (no) return toast(no, 1); if (spd) spd0 = spd; spd = 0; E.look(p); const r = E.reach(p), A = E.attPool(p); prep = { pool: A.eq, p, foe: S.own[p], att: 1, G: E.garrisonOf(p), home: A.men, lift: r.land ? 1e12 : r.lift, land: r.land, hp: E.aides(S.own[p]) }; setup();
}
const raidP = v => { const D = E.defPool(v.p); return { pool: D.eq, p: v.p, foe: v.e, att: 0, G: E.evForce(v), home: D.men, lift: 1e12, land: 1, hp: E.aides(v.e) }; };
function raid() { // müdafiə: oyunçu özü qoşulur
  const v = S.ev; if (!v) return; if (spd) spd0 = spd; spd = 0; prep = raidP(v); setup();
}
/* hücum olanda ölkə özü qorunur (S.ad === 0 deyilsə): ekrana heç nə çıxmır, vaxt dayanmır, nəticə «Müharibə» bölməsinə yazılır.
   «Müharibə» bölməsi açıqdırsa, «Qoru» düyməsi üçün 9 saniyə vaxt verilir, açıq deyilsə, döyüş dərhal keçir */
let fsp = .5; // döyüş sürəti növbəti döyüşdə də qalır
const EVW = () => tab === 'war' ? 9000 : 1200, holdOn = () => !!S && S.ad !== 0; let evT = 0, evK = null, evS = '', quiet = 0;
/* döyüş hesabı kadrlara bölünür ki, ekran donmasın. Pəncərə açıq olanda gözləyir, şərait dəyişibsə ləğv olunur */
let job = null; const calc = (b, ok, done, sl) => { if (!sl) { Battle.auto(b); return done(); } job = { b, n: 0, ok, done, s: S }; };
function jobRun() {
  const j = job; if (!j) return; if (j.s !== S || !j.ok()) { job = null; return; } if (FB || inMod()) return; const t = performance.now(), b = j.b;
  while (!b.win && j.n++ < 6000) { if (j.n % 15 === 1) { Battle.think(b, 'A', 1); Battle.think(b, 'B', b.duel); } Battle.step(b); if (performance.now() - t > 6) return; } job = null; j.done();
}
function autoHold(sl) {
  const v = S.ev; if (!v) return; if (S.own[v.p] !== S.me || !S.p[v.e]?.alive || !E.warWith(v.e, S.me)) { S.ev = null; return render(); } // hücum edən artıq yoxdur
  const P = raidP(v); P.men = Math.max(100, Math.floor(P.home)); P.rm = 0; P.re = {}; P.eq = {}; for (const k in P.pool) if (P.pool[k] >= 1) P.eq[k] = Math.floor(P.pool[k]); P.tot = full(P);
  const b = mk(P, P.p * 7 + S.week + 1); dig(b, 'B', trN(P.p)); calc(b, () => S.ev === v && S.own[v.p] === S.me, () => {
  const win = b.win === 'B', L = Battle.losses(b, 'B'), fo = Battle.losses(b, 'A');
  const part = g => ({ men: Math.round(L.men * g.men / Math.max(1, P.tot.men)), eq: Object.fromEntries(Object.entries(L.eq).map(([k, n]) => [k, n * (g.eq[k] || 0) / Math.max(1e-9, P.tot.eq[k] || 0)])) }), me = part(P), H = P.hp.filter(h => h.on); for (const h of H) E.hurt(h.o, part(h.G), 2);
  quiet = 1; try { E.settle({ p: P.p, foe: P.foe, att: 0, win, lossMe: me, lossFoe: fo }); } finally { quiet = 0; } S.ev = null; ownDirty = dirty = true; const n = E.P(P.p)[0], t = `${n} ${win ? 'was defended' : 'was lost'}: ${E.nm(P.foe)} ${num(fo.men)}, you lost ${PL(num(me.men), 'troops')}${H.length ? `. ${H.map(h => E.nm(h.o)).join(', ')} helped` : ''}`;
  (S.dl ??= []).unshift([S.week, t, win ? 1 : 0]); S.dl.length = Math.min(6, S.dl.length); save(); finish(); stepR(); }, sl);
}
/* zəifləmə xəbəri: eyni yerdə, 10 saniyə */
let wkN = null, wkT = 0; /* bir sətirlik kiçik yazı, 4,5 saniyə */ const WKT = { pw: x => [`You got weaker: power down ${nf(x.d * 100)}%`, `${x.men >= 100 ? `${num(x.men)} fewer troops in the last ${PL(x.w, 'weeks')}. ` : ''}Recruit new troops and repair damaged equipment`, 'men'], cash: x => [x.w ? 'Your money is running out' : 'Your treasury is empty', `${x.w ? `The treasury will be empty in about ${PL(x.w, 'weeks')}. ` : ''}${x.net < 0 ? `The budget loses ${usd(-x.net)} a week: cut spending or raise income` : 'Raise income'}`, 'me'], mor: x => [`Public morale has dropped: ${nf(x.v)}%`, 'The army fights badly and a revolt is possible. Lower the military tax', 'me'] };
function weakShow() { const x = S && S.over !== 'lost' && E.weaken(); if (!x) return; const [t, d, b] = WKT[x.k](x); wkN = { s: S, t, d, b }; wkT = 4500; }
Object.assign(act, { wkg() { const b = wkN?.b || 'me'; wkN = null; if (CT) act.ctx(); act.tab(b); }, wkx() { wkN = null; } });
document.body.insertAdjacentHTML('beforeend', '<div id="evb" class="wk" hidden role="status"></div>');
const evWho = v => esc(E.nm(v.e)) + (v.h?.length ? ` + ${v.h.map(j => esc(E.nm(j))).join(' + ')}` : '');
function evFrame(dt) { // hər kadrda çağırılır
  const free = $('modal').hidden && $('fight').hidden, w = wkN && S && wkN.s === S && S.over !== 'lost' && wkT > 0 && free; dt = Math.min(dt, 250);
  if (!w) { if (wkN && (wkN.s !== S || wkT <= 0)) wkN = null; if (!$('evb').hidden) $('evb').hidden = true; }
  else { wkT -= dt; if (evS !== wkN && !busy) { evS = wkN; $('evb').innerHTML = btn('wkg', `<span>${wkN.t}</span>`).replace('<button', `<button title="${esc(wkN.d)}"`); } if (evS === wkN) $('evb').hidden = false; }
  if (job && !S?.ev) jobRun(); const v = S?.ev; if (!v || !holdOn() || S.over === 'lost') { evK = null; return; } if (evK !== v) { evK = v; evT = 0; } if (spd && free) evT += dt;
  jobRun(); if (evT >= EVW() && free && !busy && !job) { evK = null; autoHold(1); }
}
/* prep: men/eq döyüşə başlayanlar, rm/re yedək, gar qarnizon da çağırılıb */
const maxM = () => Math.max(100, Math.floor(prep.home + (prep.gar ? Math.floor(E.garrison()) : 0)));
const maxA = () => Math.min(maxM(), Math.max(100, Math.floor(prep.lift))); // dənizdə ilk səfərə gəmilərin tutumu qədər, qalanı yedək kimi ikinci səfərlə
function setup() { prep.gar = 0; plan(100, 0); prepD(); }
function plan(a, r) { const P = prep, m = maxM(); P.pc = a + ' ' + r; P.men = Math.min(maxA(), Math.round(m * a / 100)); P.rm = Math.min(m - P.men, Math.round(m * (a + r) / 100) - P.men); P.eq = {}; P.re = {}; for (const k in P.pool) { P.eq[k] = Math.ceil(P.pool[k] * a / 100); P.re[k] = Math.min(P.pool[k] - P.eq[k], Math.round(P.pool[k] * r / 100)); } }
const reD = f => { const m = $('modal').firstChild, y = m?.scrollTop || 0, o = [...$('modal').querySelectorAll('details')].map(d => d.open); f(); prepD(); $('modal').querySelectorAll('details').forEach((d, i) => d.open = o[i]); $('modal').firstChild.scrollTop = y; };
act.plan = v => reD(() => plan(...v.split(' ').map(Number)));
act.gar = () => reD(() => { prep.gar = prep.gar ? 0 : 1; const [a, r] = (prep.pc || '100 0').split(' ').map(Number); plan(a, r); });
const resF = P => E.myForce(P.rm, Object.fromEntries(Object.entries(P.re).filter(x => x[1] > 0))), hasR = P => P.rm > 0 || Object.values(P.re).some(n => n > 0);
const defBase = y => y < 1935 ? .3 : .42; // müdafiəçinin üstünlüyü (tools/test-stance.mjs ilə ölçülüb)
const odds = r => r > 1.2 ? ['You have the advantage', 'good'] : r > .85 ? ['Forces are equal, tactics will decide', ''] : ['The enemy is strong, the risk is high', 'bad'];
const full = P => { const F = E.join(E.myForce(P.men, P.eq), P.hp.filter(h => h.on).map(h => h.G)); return P.att ? P.land ? F : { ...F, q: F.q * (1 + E.navy()) } : E.P(P.p)[6] ? { ...F, q: F.q * (1 + E.navy()) } : F; }; // siz + müttəfiqlər
/* düşmən də qoşununun 20%-ni yedəkdə saxlayır */
const cut = (G, k) => { const eq = {}; for (const t in G.eq) { const r = Math.floor(G.eq[t] * .2), n = k < .5 ? r : G.eq[t] - r; if (n > 0) eq[t] = n; } const r = Math.floor(G.men * .2); return { ...G, men: k < .5 ? r : G.men - r, eq }; };
const trN = p => 2 + (S.forts[p] || 0) + (E.caps().includes(p) ? 2 + Math.floor(E.cityLv(p, 'div') / 3) : 0); // səngər sayı: istehkam və paytaxt
const mk = (P, seed) => { const me = full(P), en = P.G.men >= 1000 ? cut(P.G, .8) : P.G, b = Battle.create({ seed, bi: E.biome(P.p), A: P.att ? me : en, B: P.att ? en : me, fort: P.att ? .06 : Math.min(.65, defBase(E.year()) + .03 * S.m.bl.qal + (S.st[P.p] ? .05 : 0) + .04 * (S.forts[P.p] || 0) + .01 * (E.caps().includes(P.p) ? E.cityLv(P.p, 'div') : 0)) }); b.rs = {}; if (hasR(P)) b.rs[P.att ? 'A' : 'B'] = { f: resF(P) }; if (en !== P.G) b.rs[P.att ? 'B' : 'A'] = { f: cut(P.G, .2) }; return b; };
act.ally = v => reD(() => { const h = prep.hp.find(h => h.o === +v); h.on = h.on ? 0 : 1; });
/* udma ehtimalı: eyni qüvvələrlə 8 müxtəlif meydanda sınaq döyüşü, hissə-hissə hesablanır ki, ekran donmasın */
let simN = 0;
function chance() {
  const id = ++simN, P = prep, R = []; let b = null, n = 0; const box = () => $('pch'); if (!box()) return; box().textContent = 'Working out your chance to win…'; box().className = '';
  const go = () => {
    if (id !== simN || prep !== P || !box()) return; const t = performance.now();
    while (performance.now() - t < 14) { if (!b) { b = mk(P, 101 + R.length * 37); if (!P.att) dig(b, 'B', trN(P.p)); n = 0; } if (n++ % 15 === 0) { Battle.think(b, 'A', true); Battle.think(b, 'B', false); } Battle.step(b); if (b.win || n > 6000) { R.push(b.win === (P.att ? 'A' : 'B')); b = null; if (R.length === 8) break; } }
    const w = R.filter(x => x).length; if (R.length === 8) { const c = Math.round(w / 8 * 100); box().textContent = `Chance to win: ${c === 100 ? 'over 95%' : c === 0 ? 'under 5%' : '~' + c + '%'}`; box().className = c >= 70 ? 'good' : c <= 35 ? 'bad' : ''; } else setTimeout(go, 4);
  }; setTimeout(go, 250);
}
/* düzgün texnika: düşmənin hər qoşun növünə qarşı ən təsirli silah */
const CL = { ds: ['infantry and light troops', 'infantry'], dh: ['armoured vehicles', 'armour'], da: ['aircraft and drones', 'aircraft'] }, clsOf = k => TYPES[k].air ? 'da' : TYPES[k].hard ? 'dh' : 'ds';
function advice(P) {
  const V = { ds: P.G.men, dh: 0, da: 0 }; for (const k in P.G.eq) V[clsOf(k)] += P.G.eq[k] * TYPES[k].price * 10; const T = V.ds + V.dh + V.da, F = full(P), av = E.types(E.year()).filter(k => TYPES[k].cat !== 'sea');
  return Object.keys(V).filter(c => V[c] / T > .07).map(c => { const aa = Object.keys(P.G.eq).some(k => TYPES[k].cat === 'aa'), ef = k => TYPES[k][c] * (TYPES[k].air && !aa ? 1.9 : 1), L = av.filter(k => TYPES[k][c] > 1).sort((a, b) => ef(b) - ef(a)); if (!L.length) return ''; let need = V[c] * (c === 'ds' ? .1 : .4); for (const k in F.eq) if (TYPES[k][c] > 1.5) need -= F.eq[k] * TYPES[k].price * 10 * TYPES[k][c] / TYPES[L[0]][c]; const ok = need <= 0, k = L.find(k => TYPES[k].price * 10 <= Math.max(need, 1) * 1.6) || L[0], n = Math.max(1, Math.ceil(need / (TYPES[k].price * 10))), c1 = E.cost(k, 'buy'), m = Math.min(n, Math.floor(S.m.cash / c1));
    return `<div class="item"><div><b class="${ok ? 'good' : 'bad'}">${ok ? '✓' : '!'} ${CL[c][0]}: ${nf(V[c] / T * 100)}%</b><small style="display:block">Best answer: ${TYPES[k].name}. ${ok ? 'You have enough equipment.' : `You still need ${nf(n)}.`}</small></div>${ok || !P.att ? '' : btn('abuy', m ? `Buy ${nf(m)}, ${usd(m * c1)}` : 'Not enough money', `${k} ${m}`, '', !m)}</div>`; }).join('');
}
act.abuy = v => { const [k, n] = v.split(' '), e = E.order(k, +n, 'buy'); if (e) return toast(e, 1); save(); head(); toast(`${nf(+n)} × ${TYPES[k].name} bought, arriving in 1 week. Attack after that.`); reD(() => { }); };
const all = P => hasR(P) ? E.join(full(P), [resF(P)]) : full(P);
const oddsT = () => { const [t, c] = odds(strength(all(prep)) / strength(prep.G)); return `<b class="${c}">${t}</b>`; };
const strength = f => (f.men + E.eqOf(f.eq)) * Math.pow(f.q, .7) ** 2 / 1e3;
function prepD() {
  const P = prep, war = E.warWith(S.me, P.foe), my = () => strength(all(P));
  dialog(`<h2>${P.att ? `Attack on ${esc(E.P(P.p)[0])}` : `Defence of ${esc(E.P(P.p)[0])}`}</h2>${P.att && !war ? `<p class="bad">This means war with ${esc(E.nm(P.foe))}.</p>` : ''}
  <div class="duel"><div><span class="big" id="pmy">${pw(my())}</span><br><small>you${P.hp.some(h => h.on) ? ' and allies' : ''}</small></div><small>force</small><div><span class="big">${pw(strength(P.G))}</span><br><small>${esc(E.nm(P.foe))}: ${PL(num(P.G.men), 'troops')}</small></div></div>
  <div><b id="pch"></b><p id="podds">${oddsT()}</p></div>${P.att ? '' : `<p>In defence time is on your side. Trenches: ${trN(P.p)}, fortification level ${S.forts[P.p] || 0}.</p>`}
  <div style="display:grid;gap:10px"><h3>Divide your troops</h3><small>Troops from all your districts can go. Those sent to battle fight at once. The reserve waits behind and enters as a fresh force when you press “Send reserve”.</small>
  ${P.land ? '' : `<small>Landing from the sea: your ships carry ${PL(num(maxA()), 'troops')} per trip, and they start the battle. The rest come on the second trip as a reserve. With more ships more will land at once.</small>`}
  <div class="plan">${[['100 0', 'All to battle'], ['75 25', '75% to battle, 25% to reserve'], ['50 50', 'Half to reserve'], ['50 0', 'Half go, half stay']].map(([v, l]) => btn('plan', l, v, P.pc === v ? 'on' : '')).join('')}</div>
  <div class="trp"><b>Troops</b><b>To battle</b><b>To reserve</b>${trow('men', infName(E.year()), maxM(), P.men, P.rm)}${Object.keys(P.pool).map(k => trow(k, TYPES[k].name, P.pool[k], P.eq[k], P.re[k])).join('')}</div>
  ${(() => { const g = Math.floor(E.garrison()); return g >= 1 && P.land ? `<div class="item"><div><b>Take the garrison too: ${PL(num(g), 'troops')}</b><small style="display:block">They guard conquered provinces. If you call them, morale drops by 4%.</small></div>${btn('gar', P.gar ? 'Coming ✓' : 'Call', '', P.gar ? 'on' : '')}</div>` : ''; })()}</div>
  <div><h3>Help from allies</h3>${P.hp.length ? P.hp.map(h => `<div class="item"><div><b>${esc(E.nm(h.o))}</b><small style="display:block">${PL(num(h.G.men), 'troops')}, ${nf(Object.values(h.G.eq).reduce((a, b) => a + b, 0))} equipment</small></div>${btn('ally', h.on ? 'Coming ✓' : 'Call', h.o, h.on ? 'on' : '')}</div>`).join('') : `<small>${S.pacts.length ? 'Your allies do not fight this enemy: they have treaties with it.' : 'You have no allies. Form an alliance in “War”.'}</small>`}</div>
  <details id="padv"><summary>What equipment do you need?</summary>${advice(P)}<small>The percentage shows the make-up of the enemy force.${Battle.ammo(full(P)) < .95 ? ' Guns are over 15% of your troops and there are not enough shells for all: add infantry and armour.' : ''}</small></details>
  <div class="row foot">${btn('go', 'I will command', 'me', 'go gr')}${btn('go', 'Automatic battle', 'auto', 'gr')}${btn(P.att ? 'close' : 'giveup', P.att ? 'Cancel' : 'Retreat')}</div>`); chance();
}
const trow = (k, n, mx, a, r) => `<div><span>${n}</span><small id="tl-${k}">${trl(mx, a, r)}</small></div>${[['a', a, 'to battle'], ['r', r, 'to reserve']].map(([w, v, l]) => `<input type="number" inputmode="numeric" min="0" max="${mx}" value="${v}" data-tr="${k}" data-w="${w}" aria-label="${n}, ${l}">`).join('')}`;
const trl = (mx, a, r) => `Have ${nf(mx)}, left ${nf(Math.max(0, mx - a - r))}`;
document.addEventListener('input', e => { // say yazılanda: ikisinin cəmi olandan çox olmasın, artığı o biri sütundan çıxsın
  const t = e.target, k = t.dataset?.tr; if (!prep || !k) return; const P = prep, M = k === 'men', mx = M ? maxM() : P.pool[k], v = clamp(Math.floor(+t.value) || 0, 0, mx), w = t.dataset.w; let a = M ? P.men : P.eq[k], r = M ? P.rm : P.re[k]; if (w === 'a') { a = M ? Math.min(v, maxA()) : v; r = Math.min(r, mx - a); if (a < v) t.value = a; } else { r = v; a = Math.min(a, mx - r); }
  if (M) { P.men = a; P.rm = r; } else { P.eq[k] = a; P.re[k] = r; } P.pc = ''; if (+t.value > mx) t.value = mx; const o = $('modal').querySelector(`[data-tr="${k}"][data-w="${w === 'a' ? 'r' : 'a'}"]`); if (o) o.value = w === 'a' ? r : a; $('tl-' + k).textContent = trl(mx, a, r); $('modal').querySelectorAll('.plan .on').forEach(x => x.classList.remove('on')); $('pmy').textContent = pw(strength(all(P))); $('podds').innerHTML = oddsT(); chance();
});
act.giveup = () => { const P = prep; prep = null; E.settle({ p: P.p, foe: P.foe, att: 0, win: 0, lossMe: { men: 0, eq: {} }, lossFoe: { men: 0, eq: {} } }); ownDirty = dirty = true; closeD(); save(); if (finish()) return; if (spd0) { spd = spd0; spd0 = 0; last = performance.now(); } render(1); };
act.go = v => {
  const P = prep; if (P.men < 100 && !Object.values(P.eq).some(n => n > 0)) return toast('Send at least 100 troops to battle', 1); P.men = Math.max(P.men, 1); for (const k in P.eq) if (!P.eq[k]) delete P.eq[k]; if (P.gar && P.men + P.rm > P.home) S.m.mor = Math.max(10, S.m.mor - 4); prep = null; closeD(); if (P.att && !E.warWith(S.me, P.foe)) E.declare(S.me, P.foe); P.tot = full(P);
  const b = mk(P, P.p * 7 + S.week + 1); FB = { b, side: P.att ? 'A' : 'B', mode: 'war', P, tr: P.att ? 0 : trN(P.p) }; if (b.rs[FB.side] && v !== 'auto') b.rs[FB.side].man = 1; if (v === 'auto') { if (!P.att) autoTr(); Battle.auto(b); endFight(); } else enter();
};

/* ---------- üsyanla döyüş və avtomatik hücum ---------- */
const rebMy = (p, G) => { const D = E.defPool(p), n = Math.min(D.men, Math.max(500, Math.round(G.men * 3))), k = D.men > 0 ? n / D.men : 0, eq = {}; for (const t in D.eq) { const c = Math.floor(D.eq[t] * k); if (c > 0) eq[t] = c; } return E.myForce(Math.max(1, n), eq); }; // üsyançıdan 3 dəfə çox əsgər və ona uyğun texnika
const rebMk = p => { const G = E.rebForce(p); return Battle.create({ seed: p * 13 + S.week + 1, bi: E.biome(p), A: rebMy(p, G), B: G, fort: .06 }); };
act.rbf = v => { const [p, how] = v.split(' '); if (!E.rebSt(+p)?.arm) return closeD(); if (E.defPool(+p).men < 100) return toast('No free troops: recruit first', 1); if (spd) spd0 = spd; spd = 0; closeD(); FB = { b: rebMk(+p), side: 'A', mode: 'reb', rp: +p, tr: 0 }; if (how === 'auto') { Battle.auto(FB.b); endFight(); } else enter(); };
const aaLog = t => { (S.aa.log ??= []).unshift([S.week, t]); S.aa.log.length = Math.min(6, S.aa.log.length); toast('Auto: ' + t); };
function autoReb() { // hər həftə ən çoxu bir üsyan
  for (const p of E.rebs()) { const r = E.rebSt(p); if (!r.arm) { if (!E.rebPolice(p)) { aaLog(`${E.P(p)[0]}, the protest was broken up`); return 1; } continue; } const G = E.rebForce(p); if (E.defPool(p).men < 100 || strength(rebMy(p, G)) < strength(G) * 1.2) continue; const b = rebMk(p); Battle.auto(b); const l = Battle.losses(b, 'A'), w = b.win === 'A'; E.rebEnd(p, w, l, Battle.losses(b, 'B').men); aaLog(`${E.P(p)[0]}, revolt ${w ? 'put down' : 'not put down'}, losses ${num(l.men)}`); return 1; } return 0;
}
function autoBomb() { // yalnız qayıdan silahlar: ən zəif sərhəd vilayətini yumşaldır
  if (E.year() < 1915 || !Object.keys(S.m.inv).some(k => TYPES[k].air && S.m.inv[k].n >= 1)) return; for (const w of E.myWars()) { const o = w.a === S.me ? w.d : w.a, t = weakest(o)?.[0] ?? E.provs(o)[0]; if (E.bombNo(t)) continue; const eq = Object.fromEntries(E.bombKit(t).filter(x => x.ok && !x.one).map(x => [x.k, x.n])), r = E.bomb(t, eq, 'men'); if (!r.no) { shoot(r.from, t, 3, 1); aaLog(`${E.P(t)[0]} was hit from afar, the enemy lost: ${hitLine({ men: r.men, eq: r.eqL, ind: r.ind, cash: r.cash })}`); return; } }
}
function autoWar(sl) {
  const a = S.aa; if (!a || S.over === 'lost' || S.ev || FB || inMod()) return; if (a.r && autoReb()) return; if (a.b) autoBomb(); if (!a.w || S.week < (a.at || 0)) return; a.at = S.week + 3; if (S.m.mor < 35) return void (a.no = 'Waiting: troop morale is below 35%.');
  const foes = E.myWars().map(w => w.a === S.me ? w.d : w.a), L = foes.length ? foes : a.w === 2 && S.agg < 50 ? E.neighbors(S.me).filter(o => !E.allied(o, S.me) && !S.trade.includes(o)) : []; if (!L.length) return void (a.no = a.w === 2 && !foes.length && S.agg >= 50 ? 'Waiting: aggression is above 50.' : 'Waiting: there is no war.'); let best = null;
  for (const o of L) for (const p of E.provs(o)) { if (E.canAttack(p) || (E.capOf(o) === p && E.nukeBlock(o))) continue; const G = E.garrisonOf(p), A = E.attPool(p), R = E.reach(p), men = Math.min(A.men, R.land ? 1e12 : R.lift); if (men < 100) continue; const r = strength(E.myForce(men, A.eq)) / Math.max(.001, strength(G)); if (!best || r > best.r) best = { r, p, o, G, A, R, men }; }
  if (!best || best.r < (foes.length ? 1.35 : 1.7)) return void (a.no = 'Waiting: you do not have the advantage yet, strengthen the army.'); a.no = ''; const { p, o, G, A, R, men } = best; if (!foes.length) E.declare(S.me, o);
  const P = { p, foe: o, att: 1, G, pool: A.eq, home: A.men, men, rm: 0, eq: { ...A.eq }, re: {}, hp: [], land: R.land }, b = mk(P, p * 7 + S.week + 1); calc(b, () => S.own[p] === o && !E.canAttack(p) && !S.ev, () => {
  const w = b.win === 'A', l = Battle.losses(b, 'A'), r = E.settle({ p, foe: o, att: 1, win: w, lossMe: l, lossFoe: Battle.losses(b, 'B') }); ownDirty = dirty = true; if (w && r.end === 'fall') store.xp++; aaLog(`${E.P(p)[0]} (${E.nm(o)}) ${w ? r.end === 'fall' ? `taken, the country surrendered. You got: ${PL(num(r.sp.men), 'troops')}, ${usd(r.sp.cash)}, equipment: ${spL(r.sp, 3)}` : r.end === 'nuke' ? ': forced peace' : 'taken' : 'not taken'}, losses ${num(l.men)}`); }, sl);
}

/* ---------- döyüş bölməsi (sərbəst, tarixi, onlayn) ---------- */
let fy = 2026, fmode = 'eq';
const equal = (y, name, k = 1) => { const n = 60000 * k; return { name, men: n, eq: E.arsenal(n * .07, 1, y, 1), q: 1, y, mod: {} }; };
const ownForce = () => { const e = {}; for (const k in S.m.inv) if (S.m.inv[k].n) e[k] = S.m.inv[k].n; return E.myForce(E.free(), e); };
function fightTab() {
  const top = Net.state === 'on' ? `<div class="seg ${Net.p2on() ? '' : 's3'}">${[['duel', 'Online'], ...(Net.p2on() ? [] : [['klan', 'Clan']]), ['chat', 'Chat' + (chatNew() ? ' •' : '')]].map(([k, l]) => btn('oseg', l, k, oseg === k ? 'on' : '')).join('')}</div>` : ''; if (top && oseg === 'klan') return top + klanT(); if (top && oseg === 'chat') return top + chatT();
  const all = Net.peers(), L = all.filter(p => inMode(p.presence.pl)), oth = store.om === 'fr' ? 0 : all.filter(p => !okG(p.presence.pl?.g) && elOf(p) !== myEl()).length, me = Net.me(), inv = all.filter(p => p.presence.ch?.to === me && p.presence.ch.id !== declined), kn = p => { const c = okC(p.presence.pl?.c); return c ? `, clan: ${esc(c.n)}` : ''; };
  return `${top}<div>${Net.state === 'on' ? `<h2>${store.om === 'fr' ? 'Play with friends' : `Public online, state ${myEl()}`}</h2><div class="row" style="margin:10px 0">${btn('fmode', 'With everyone', 'all', 'gr' + (store.om === 'fr' ? '' : ' on'), Net.p2on() ? 'Only games with friends work here' : '')}${btn('fmode', 'Only with friends', 'fr', 'gr' + (store.om === 'fr' ? ' on' : ''))}</div>${store.om === 'fr' ? friendT() : ''}<label class="f" for="nick">Your name<input type="text" id="nick" maxlength="20" value="${esc(store.nick || '')}" placeholder="Commander"></label>
  ${inv.map(p => `<div class="quest" style="margin-top:10px"><h3>${esc(pn(p))} challenges you to battle</h3><span>${p.presence.ch.m === 'own' ? 'Each with their own army. The loser joins the winner\'s clan' : `Equal forces, ${ys(+p.presence.ch.y || 2026)}`}</span><div class="row">${btn('accept', 'Accept', p.peer, 'go')}${btn('decline', 'Cancel', p.presence.ch.id)}</div></div>`).join('')}
  ${L.length ? L.map(p => `<div class="item"><div><h3>${esc(pn(p))}</h3><small>${p.presence.pl.w ? `${esc(String(p.presence.pl.w).slice(0, 40))}, power ${nf(+p.presence.pl.pw || 0)}` : 'No campaign'}${kn(p)}${p.presence.pl.b ? ', in battle' : ''}</small></div><div class="row">${btn('invite', 'Equal', p.peer + ' eq', '', p.presence.pl.b)}${btn('invite', 'With my army', p.peer + ' own', '', p.presence.pl.b || !S || !p.presence.pl.pw)}</div></div>`).join('') : `<p style="margin-top:10px">${store.om === 'fr' ? 'Your friend has not joined yet. They will appear here after opening the game with the same code.' : 'No other players in this state right now. Anyone who opens the game at the same time will appear here.'}</p>`}${oth ? `<small>There are ${PL(oth, 'players')} in other states.</small>` : ''}${baseT()}<small>In a battle “With my army” the loser joins the winner's clan. Losses of online battles do not carry over to your campaign.</small>` : `<h2>Online battle with a friend</h2>${Net.canP() ? `<p class="dim">Open a room and send the code to your friend. When you are both in the game you can challenge each other.</p>${friendT()}` : Net.state === 'wait' ? '<p>Joining the room…</p>' : Net.state === 'login' ? `<p>Sign in with your Google account for online battles, clans and chat.</p><div class="row">${btn('gin', 'Sign in with Google', '', 'go')}</div>` : '<p>Online mode is not connected right now.</p>'}`}</div>
  <div><h2>Against the computer</h2><p class="dim">A practice battle outside the campaign. In attack take the enemy flag, in defence protect yours.</p><div class="two" style="margin:10px 0"><label>Year<input type="number" id="fyr" min="-500" max="2026" value="${fy}"></label><label>Place<select id="fbi">${[['field', 'Plains'], ['mount', 'Mountains'], ['snow', 'Snow'], ['desert', 'Desert'], ['jungle', 'Jungle'], ['steppe', 'Steppe']].map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label></div><div class="row">${btn('free', 'I attack', 'A', 'go gr')}${btn('free', 'I defend', 'B', 'gr')}</div></div>
  <div><h2>Historical battles</h2><p class="dim">Repeat history, or change it with the losing side. Troop numbers are historians' estimates.</p>${E.H.map(h => `<div class="item"><div><h3>${h.name}, ${ys(h.y)}</h3><small>${h.a} ${num(h.na)} — ${h.b} ${num(h.nb)}${store['h' + h.id + 'B'] ? '. You changed history' : store['h' + h.id + 'A'] ? '. Won' : ''}</small></div>${btn('hist', 'Battle', h.id)}</div>`).join('')}</div>`;
}
document.addEventListener('change', e => { if (e.target.id === 'fyr') fy = clamp(+e.target.value || 2026, -500, 2026); if (e.target.id === 'nick') { store.nick = e.target.value.trim().slice(0, 20); persist(); announce(); } });
act.free = v => { fy = clamp(+$('fyr').value || 2026, -500, 2026); spd = 0; FB = { b: Battle.create({ seed: Math.floor(Math.random() * 9999) + 1, bi: $('fbi').value, A: equal(fy, v === 'A' ? 'You' : 'Computer', 1), B: equal(fy, v === 'A' ? 'Computer' : 'You') , fort: v === 'B' ? defBase(fy) : .06 }), side: v, mode: 'free', tr: v === 'B' ? 3 : 0 }; enter(); };
act.hist = v => { const h = E.H.find(x => x.id === v); spd = 0; dialog(`<h2>${h.name}, ${ys(h.y)}</h2><p>Winner in history: ${h.a}. Which side do you fight for?</p><div class="row">${btn('hgo', h.a, v + ' A', 'gr')}${btn('hgo', `Change history with ${h.b}`, v + ' B', 'go gr')}</div>${btn('close', 'Back')}`); };
act.hgo = v => { const [i, s] = v.split(' '), h = E.H.find(x => x.id === i); closeD(); FB = { b: Battle.create({ seed: Math.abs(h.y) + 1, bi: h.bi, A: E.histForce(h, 'a'), B: E.histForce(h, 'b'), duel: 1 }), side: s, mode: 'hist', h }; enter(); };

/* ---------- onlayn: hər şey presence ilə gedir, simulyasiyanı dəvət edən aparır ---------- */
let declined = null, sent = null, nr = null;
const pn = p => String(p.presence.pl.n || 'Commander').slice(0, 20);
const myEl = () => S ? E.EL() : elP || elMax(), elOf = p => clamp(Math.round(+p.presence.pl?.e) || 1, 1, 99); // onlaynda yalnız eyni əyalətin oyunçuları görünür
const announce = () => Net.set({ pl: { n: store.nick || 'Commander', w: S ? E.nm(S.me).slice(0, 40) : '', pw: S ? Math.round(E.power(S.me)) : 0, e: myEl(), g: store.om === 'fr' ? okG(store.fr) : '', c: myC(), b: FB && (FB.mode === 'host' || FB.mode === 'guest') ? 1 : 0, ...(Net.bases() ? { u: Net.bases().id } : {}) } });
const validF = f => { // qarşı tərəfdən gələn qüvvəni yoxla
  if (!f || typeof f !== 'object') return null; const o = { name: String(f.name || 'Rival').slice(0, 40), men: clamp(+f.men || 100, 100, 5e7), q: clamp(+f.q || 1, .1, 8), y: clamp(+f.y || 2026, -500, 2100), eq: {}, mod: {} }; for (const k in f.eq || {}) if (Object.hasOwn(TYPES, k)) o.eq[k] = clamp(+f.eq[k] || 0, 0, 1e7); for (const k in f.mod || {}) if (Object.hasOwn(CATS, k)) o.mod[k] = clamp(+f.mod[k] || 0, 0, 10); return o; };
act.invite = v => { const [to, m] = v.split(' '); sent = { to, id: 'b' + Math.random().toString(36).slice(2, 10), m, y: fy, f: m === 'own' ? ownForce() : null }; Net.set({ ch: sent, ac: null }); toast('Invitation sent'); };
act.decline = v => { declined = v; render(); };
act.accept = async peer => { const p = Net.peers().find(p => p.peer === peer), c = p?.presence.ch; if (!c) return toast('The invitation is no longer valid', 1); if (c.m === 'own' && !S) return toast('To fight with your own army, open a campaign first', 1); declined = c.id; Net.set({ ch: null, ac: { to: peer, id: c.id, n: store.nick || 'Commander', f: c.m === 'own' ? ownForce() : null } }); await joinRoom(String(c.id), 'guest', pn(p), uidOf(p), c.m === 'own'); };
async function joinRoom(id, mode, foe, pu0 = '', own = 0) { spd = 0; if (!/^b[a-z0-9]{1,20}$/.test(id)) return; try { nr = await Net.join(id); } catch { return toast('Could not join the room', 1); } FB = { mode, foe, side: mode === 'host' ? 'A' : 'B', b: null, seen: Date.now(), ord: {}, os: 0, done: 0, pu: pu0, own }; nr.onPeers(() => netRoom(), () => { if (FB && !FB.b?.win) lostPeer(); }); announce(); }
function netEvent() {
  if (!FB && sent) { const p = Net.peers().find(p => p.presence.ac?.id === sent.id && p.peer === sent.to); if (p) { const c = sent, a = p.presence.ac; sent = null; Net.set({ ch: null }); joinRoom(c.id, 'host', pn(p), uidOf(p), c.m === 'own').then(() => { if (!FB) return; const me = store.nick || 'Commander', A = c.f || equal(c.y, me), B = validF(a.f) || equal(c.y, pn(p)); A.name = me; B.name = pn(p); FB.init = { seed: Math.floor(Math.random() * 9999) + 1, bi: ['field', 'mount', 'snow', 'steppe', 'jungle'][Math.floor(Math.random() * 5)], A, B, duel: 1 }; FB.b = Battle.create(FB.init); nr.presence({ init: FB.init }); enter(); }); } }
  if (tab === 'fight' && !FB) render(); chatR(); if (Net.bases() && !baseRd) baseSync(); if (!announced && Net.state === 'on') { announced = 1; announce(); }
}
let announced = 0;

/* ---------- dost otağı, klan, çat ----------
   Hər şey oyunçunun öz sənədindədir (bases/<id>): g dost kodu, c klan {i, n, at, x: bu vaxta qədər çıxmaq olmaz}, m son mesajlar [{i, t, x, r}].
   r: 'all' | 'k:<klan>' | 'g:<kod>'. Başqalarının məlumatına etibar yoxdur: hər dəfə yoxlanır, həmişə esc ilə göstərilir. */
let oseg = 'duel', chr = 'all', msAt = 0;
const okG = g => typeof g === 'string' && /^[a-z0-9]{4,10}$/.test(g) ? g : '', okC = c => c && okId(c.i) && typeof c.n === 'string' && c.n.trim() ? { i: c.i, n: c.n.trim().slice(0, 20), at: +c.at || 0, x: Math.min(+c.x || 0, Date.now() + 864e5) } : null;
const okM = m => m && okId(m.i) && typeof m.x === 'string' && m.x.trim() && typeof m.r === 'string' && /^(all|[kg]:[\w-]{1,40})$/.test(m.r) ? { i: m.i, t: Math.min(+m.t || 0, Date.now()), x: m.x.slice(0, 200), r: m.r } : null;
const inMode = b => !b ? false : store.om === 'fr' ? !!okG(store.fr) && b.g === store.fr : !okG(b.g) && (clamp(Math.round(+b.e) || 1, 1, 99)) === myEl();
const rid = p => p + Math.random().toString(36).slice(2, 10);
const mkCode = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join(''); // oxşar hərflər (i, l, o, 0, 1) yoxdur
const frGo = () => { if (!Net.canP()) return; announced = 0; const g = store.om === 'fr' ? okG(store.fr) : ''; Net.lobby(g); }; // hesabsız dost döyüşü
const putB = () => (Net.bases() ? basePut() : Promise.resolve()).catch(() => toast('Not saved, check the internet', 1));
function friendT() {
  const g = okG(store.fr); return `<div class="buy" style="margin-bottom:12px">${g ? `<div class="item"><div><h3>Friend code: ${g.toUpperCase()}</h3><small>Your friend should type this code in the game. Only people with the same code see each other.</small></div>${btn('fcp', 'Copy', '', 'go')}</div>` : '<small>Open a new room or type your friend\'s code.</small>'}<div class="row"><input type="text" id="fcd" maxlength="10" placeholder="Friend's code" aria-label="Friend's code" style="flex:1;width:auto" autocapitalize="characters" autocomplete="off">${btn('fjn', 'Join')}</div>${btn('fmk', g ? 'Make a new code' : 'Open room', '', g ? '' : 'go')}</div>`;
}
act.oseg = v => { oseg = v; if (v === 'chat') chatSeen(); render(1); baseSync(); };
act.fmode = v => { store.om = v; persist(); announce(); putB(); render(); };
act.fmk = () => { store.fr = mkCode(8); store.om = 'fr'; persist(); frGo(); announce(); putB(); render(); };
act.fjn = () => { const g = okG($('fcd').value.trim().toLowerCase()); if (!g) return toast('The code has 4–10 letters and digits', 1); store.fr = g; store.om = 'fr'; persist(); frGo(); announce(); putB(); render(1); baseSync(); toast('You joined a friend\'s room'); };
act.fcp = async () => { const t = window.claude ? store.fr.toUpperCase() : location.origin + location.pathname + '#D-' + store.fr; try { await navigator.clipboard.writeText(t); toast(window.claude ? 'Code copied' : 'Link copied, send it to your friend'); } catch { dialog(`<h2>Send it to your friend</h2><textarea rows="3" readonly>${esc(t)}</textarea>${btn('close', 'Close')}`); } };

const myC = () => okC(mineB.c), people2 = () => { const id = Net.bases()?.id; return [...(id && baseRd ? [{ u: id, n: store.nick || 'Commander', w: S ? E.nm(S.me) : mineB.w, pw: S ? E.power(S.me) : mineB.pw || 0, c: myC(), at: Date.now(), me: 1 }] : []), ...baseL]; };
function clans() { const K = {}; for (const b of people2()) if (b.c) { const k = K[b.c.i] ??= { i: b.c.i, n: b.c.n, a: 1e15, pw: 0, l: [] }; if (b.c.at < k.a) { k.a = b.c.at; k.n = b.c.n; } k.pw += b.pw; k.l.push(b); } return Object.values(K).sort((a, b) => b.pw - a.pw); }
const mates = () => { const c = myC(); return c ? people2().filter(b => b.c?.i === c.i).length : 0; }, klanK = () => 1 + Math.min(1, .1 * Math.max(0, mates() - 1)); // onlayn mükafata klan əlavəsi
function klanT() {
  if (!Net.bases()) return '<p>You need to sign in for clans.</p>'; if (!baseRd) return '<p>Loading…</p>'; const c = myC(), K = clans(), k = c && K.find(x => x.i === c.i), live = new Set(Net.peers().map(uidOf)), lock = c && c.x > Date.now() ? Math.ceil((c.x - Date.now()) / 36e5) : 0;
  return `${c ? `<div><h2>${esc(k?.n || c.n)}</h2><p class="dim">${PL(k?.l.length || 1, 'members')}, total power ${nf(k?.pw || 0)}. Your online reward +${nf((klanK() - 1) * 100)}%.</p>${(k?.l || []).sort((a, b) => b.pw - a.pw).slice(0, 40).map(b => `<div class="item"><div><h3>${esc(b.n)}${b.me ? ' (you)' : ''}</h3><small>${b.w ? esc(b.w) + ', ' : ''}power ${nf(b.pw)}</small></div><small class="${b.me || live.has(b.u) ? 'good' : ''}">${b.me || live.has(b.u) ? 'in the game' : 'not in the game'}</small></div>`).join('')}<div class="row">${btn('kch', 'Clan chat', '', 'go')}${btn('klv', lock ? `Leave: in ${PL(lock, 'hours')}` : 'Leave clan', '', '', !!lock)}</div></div>` : `<div><h2>Clan</h2><p>Create your own clan or join one. Members do not attack each other, and each member raises the online reward by 10%.</p><div class="row" style="margin-top:10px"><input type="text" id="kn" maxlength="20" placeholder="Clan name" aria-label="Clan name" style="flex:1;width:auto">${btn('kmk', 'Create', '', 'go')}</div></div>`}
  <div><h3>Strongest clans</h3>${K.length ? K.slice(0, 20).map((x, i) => `<div class="item"><div><h3>${i + 1}. ${esc(x.n)}</h3><small>${PL(x.l.length, 'members')}, power ${nf(x.pw)}</small></div>${c ? c.i === x.i ? '<small class="good">your clan</small>' : '' : btn('kjn', 'Join', x.i)}</div>`).join('') : '<small>There are no clans yet, create the first one.</small>'}</div><small>A player you defeat online with your own army joins your clan and cannot leave for 24 hours. If you lose, you join the winner's clan.</small>`;
}
const setC = c => { mineB.c = c; announce(); return putB(); };
act.kmk = () => { const n = $('kn').value.trim().slice(0, 20); if (n.length < 2) return toast('Give the clan a name of at least 2 letters', 1); setC({ i: rid('k'), n, at: Date.now(), x: 0 }); toast(`The clan “${n}” was created`); render(1); };
act.kjn = i => { const k = clans().find(x => x.i === i); if (!k) return; setC({ i, n: k.n, at: Date.now(), x: 0 }); toast(`You joined the clan “${k.n}”`); render(1); };
act.klv = () => { const c = myC(); if (!c || c.x > Date.now()) return; setC(null); toast('You left the clan'); render(1); };
act.kch = () => { chr = 'k'; act.oseg('chat'); };
const wonC = () => { if (!myC()) { mineB.c = { i: rid('k'), n: ((store.nick || 'Commander') + ' clan').slice(0, 20), at: Date.now(), x: 0 }; announce(); } return myC(); }; // qalibin klanı yoxdursa, özü yaranır

const chRoom = k => k === 'k' ? myC() ? 'k:' + myC().i : '' : k === 'g' ? okG(store.fr) ? 'g:' + store.fr : '' : 'all';
function chatL(r) { // sənədlərdən və oyunda olanlardan mesajları yığ
  const O = new Map(), add = (u, n, L, me) => { for (const q of Array.isArray(L) ? L.slice(-15) : []) { const m = okM(q); if (m && m.r === r && !(store.mut || []).includes(u)) O.set(u + m.i, { ...m, u, n, me }); } };
  add(Net.bases()?.id || 'me', store.nick || 'Commander', mineB.m, 1); for (const b of baseL) add(b.u, b.n, b.m); for (const p of Net.peers()) add(uidOf(p) || p.peer, pn(p), p.presence.ms); return [...O.values()].sort((a, b) => a.t - b.t).slice(-60);
}
const chatNew = () => ['all', 'k', 'g'].some(k => { const r = chRoom(k); return r && chatL(r).some(m => !m.me && m.t > (store.cs?.[k] || 0)); }), chatSeen = () => { (store.cs ??= {})[chr] = Date.now(); persist(); };
const chT = t => { const d = new Date(t), n = new Date(); return (d.toDateString() === n.toDateString() ? '' : `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')} `) + `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const chatH = () => { const L = chatL(chRoom(chr)); return L.map(m => `<div class="msg${m.me ? ' me' : ''}"><b>${esc(m.n)}</b><small>${chT(m.t)}</small>${m.me ? '' : btn('cmu', 'Hide', m.u)}<p>${esc(m.x)}</p></div>`).join('') || '<small>No messages yet. Write the first one.</small>'; };
function chatT() {
  if (chr !== 'all' && !chRoom(chr)) chr = 'all'; return `<div class="chips">${btn('chr', 'Everyone', 'all', chr === 'all' ? 'on' : '')}${btn('chr', 'Clan', 'k', chr === 'k' ? 'on' : '', !myC())}${btn('chr', 'Friends', 'g', chr === 'g' ? 'on' : '', !okG(store.fr))}</div><div id="chl" aria-live="polite">${chatH()}</div>
  <div class="row chw"><input type="text" id="chi" maxlength="200" placeholder="${chr === 'k' ? 'Write to the clan' : chr === 'g' ? 'Write to friends' : 'Write to everyone'}" aria-label="Message" enterkeyhint="send" autocomplete="off">${btn('chs', 'Send', '', 'go')}</div><small>Do not write phone numbers, addresses or passwords. Clan and friend chats are not fully private either.${store.mut?.length ? ` Hidden: ${store.mut.length}.` : ''}</small>${store.mut?.length ? btn('cmu', 'Show hidden', '') : ''}`;
}
function chatR() { const l = $('chl'); if (!l || oseg !== 'chat' || tab !== 'fight') return; const h = chatH(); if (l.dataset.h === h) return; const first = !l.dataset.h, p = $('panel'), end = p.scrollHeight - p.scrollTop - p.clientHeight < 160; l.dataset.h = h; l.innerHTML = h; if (first || end) p.scrollTop = p.scrollHeight; chatSeen(); }
act.chr = v => { chr = v; chatSeen(); render(1); chatR(); };
act.cmu = u => { store.mut = u ? [...new Set([...(store.mut || []), u])].slice(-50) : []; persist(); render(); toast(u ? 'This player\'s messages are hidden' : 'Everyone is visible again'); };
act.chs = () => { const t = $('chi'), x = t.value.replace(/\s+/g, ' ').trim().slice(0, 200), r = chRoom(chr); if (!x || !r) return; if (Date.now() - msAt < 1500) return toast('Wait a little', 1); msAt = Date.now(); mineB.m = [...(mineB.m || []), { i: rid('m'), t: msAt, x, r }].slice(-15); t.value = ''; Net.set({ ms: mineB.m.slice(-3) }); putB(); chatR(); $('panel').scrollTop = 1e9; };
document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; if (e.target.id === 'chi') act.chs(); if (e.target.id === 'fcd') act.fjn(); });

/* ---------- oyunda olmayanda avtomatik müdafiə ----------
   Hər oyunçu yalnız öz sənədini yazır: bases/<id> = {n ad, w ölkə, pw güc, f qüvvə, h istehkam, at, r: hücum hesabatlarım, s: gördüyüm hesabatlar}.
   Hücum edənin hesabatı onun öz sənədində qalır, müdafiə olunan qayıdanda oradan oxuyur. */
let baseRd = 0, baseAt = 0, baseL = [], mineB = { r: [], s: [], m: [] }, baseJ = '', baseBusy = 0;
function baseOut() { baseRd = 0; baseL = []; baseJ = ''; mineB = { r: [], s: [], m: [] }; } // hesab dəyişəndə başqasının məlumatı qarışmasın
const uidOf = p => typeof p.presence.pl?.u === 'string' ? p.presence.pl.u.slice(0, 128) : '';
const okId = x => typeof x === 'string' && /^[\w-]{1,40}$/.test(x);
const baseParse = ([u, j]) => { try { const d = JSON.parse(j); if (!d || typeof d !== 'object') return null; return { u, n: String(d.n || 'Commander').slice(0, 20), e: clamp(Math.round(+d.e) || 1, 1, 99), w: String(d.w || '').slice(0, 40), pw: Math.max(0, +d.pw || 0), h: clamp(+d.h || 0, 0, .2), at: +d.at || 0, f: d.f ? validF(d.f) : null, g: okG(d.g), c: okC(d.c), m: Array.isArray(d.m) ? d.m.slice(-15).map(okM).filter(Boolean) : [], r: Array.isArray(d.r) ? d.r.slice(-20).filter(x => x && okId(x.i)) : [], s: Array.isArray(d.s) ? d.s.filter(okId).slice(-80) : [] }; } catch { return null; } };
function baseForce() { const eq = {}; for (const k in S.m.inv) if (S.m.inv[k].n >= 1) eq[k] = Math.floor(S.m.inv[k].n); return E.myForce(S.m.men, eq); }
async function basePut() { // öz sənədimi yenilə: yalnız dəyişəndə
  const B = Net.bases(); if (!B || !baseRd) return; const on = store.ad !== 0, c = capF();
  if (S && on) mineB.f = baseForce(); if (!on) mineB.f = null;
  const d = { n: store.nick || 'Commander', e: S ? E.EL() : mineB.e || 1, w: S ? E.nm(S.me).slice(0, 40) : mineB.w || '', pw: S ? Math.round(E.power(S.me)) : mineB.pw || 0, h: S ? c : mineB.h || 0, f: mineB.f || null, g: store.om === 'fr' ? okG(store.fr) : '', c: myC(), m: (mineB.m || []).slice(-15), r: mineB.r.slice(-20), s: mineB.s.slice(-80) }, j = JSON.stringify(d);
  Object.assign(mineB, d); if (j === baseJ) return; await B.put(JSON.stringify({ ...d, at: Date.now() })); baseJ = j;
}
const capF = () => S ? Math.min(.2, .01 * (S.forts[E.capOf(S.me)] || 0) + .03 * S.m.bl.qal) : 0; // paytaxtın istehkamı müdafiəyə kömək edir
async function baseSync() {
  const B = Net.bases(); if (!B || baseBusy) return; baseBusy = 1; baseAt = Date.now();
  try { const L = (await B.list()).map(baseParse).filter(Boolean), me = L.find(x => x.u === B.id); if (Net.bases() !== B) return;
    if (!baseRd) { const q = mineB; if (me) mineB = { ...me }; else mineB = { r: [], s: [], m: [] }; mineB.r = [...mineB.r, ...q.r]; mineB.m = [...(mineB.m || []), ...(q.m || [])].slice(-15); baseRd = 1; announce(); }
    baseL = L.filter(x => x.u !== B.id).sort((a, b) => b.at - a.at); baseNews(); await basePut(); if (tab === 'fight' && !FB && !['nick', 'chi', 'kn', 'fcd'].includes(document.activeElement?.id)) render(); chatR();
  } catch { } finally { baseBusy = 0; }
}
function report(u, k, win, me, fo) { // u: müdafiə olunan oyunçu, win: mən qazandım
  if (!u || !Net.bases()) return; mineB.r.push({ i: Math.random().toString(36).slice(2, 12), u, k, w: win ? 1 : 0, ...(win ? { c: wonC() } : {}), a: Math.round(me.men), d: Math.round(fo.men), t: Date.now() }); mineB.r = mineB.r.slice(-20); basePut().catch(() => { });
}
function baseNews() { // siz olmayanda nə olub
  const id = Net.bases()?.id; if (!id || !baseRd || !S || FB || !$('modal').hidden || prep) return; // kampaniya açılana qədər gözləyir ki, mükafat itməsin
  const N = baseL.flatMap(b => b.r.filter(r => r.u === id && !mineB.s.includes(r.i)).map(r => ({ ...r, n: b.n }))).sort((a, b) => (+a.t || 0) - (+b.t || 0)).slice(-10); if (!N.length) return;
  mineB.s.push(...N.map(r => r.i)); basePut().catch(() => { }); const good = N.filter(r => !r.w).length; let x = ''; if (good) { const g = E.SC.pol[S.me].val * .02 * Math.min(3, good); S.m.cash += g; x = `<p class="good">Defence reward: +${usd(g)}</p>`; save(1); }
  const cap = N.filter(r => r.w && okC(r.c) && okC(r.c).i !== myC()?.i).pop(); if (cap) { const c = okC(cap.c); setC({ i: c.i, n: c.n, at: Date.now(), x: Date.now() + 864e5 }); x += `<div class="quest"><h3>You joined the clan “${esc(c.n)}”</h3><span>${esc(cap.n)} defeated you. You can leave the clan after 24 hours.</span></div>`; }
  render(); dialog(`<h2>${N.every(r => r.k === 'duel') ? 'Result of the online battle' : 'While you were away'}</h2>${N.map(r => `<div class="item"><div><h3>${esc(r.n)} ${r.k === 'duel' ? 'defeated you' : r.k === 'left' ? ': your battle is over' : 'attacked you'}</h3><small class="${r.w ? 'bad' : 'good'}">${r.w ? 'Your army lost' : r.k === 'left' ? 'Your army won by itself' : 'Your army defended itself and won'}. Your losses ${num(clamp(+r.d || 0, 0, 5e7))}, the rival's losses ${num(clamp(+r.a || 0, 0, 5e7))}.</small></div></div>`).join('')}${x}<small>Losses of these battles do not carry over to your campaign.</small>${btn('close', 'Got it', '', 'go')}`);
}
const hitWait = u => { const t = Math.max(0, ...mineB.r.filter(r => r.u === u && r.k === 'hit').map(r => +r.t || 0)), m = Math.ceil((t + 36e5 - Date.now()) / 6e4); return m > 0 ? `You can attack this player again in ${PL(m, 'minutes')}` : ''; };
function baseT() {
  if (!Net.bases()) return ''; const on = store.ad !== 0, live = new Set(Net.peers().map(uidOf)), L = baseL.filter(b => b.f && inMode(b) && !live.has(b.u)).slice(0, 12);
  return `<div class="buy" style="margin:12px 0"><div class="item"><div><h3>Automatic defence</h3><small>${on ? S ? 'If you are attacked after leaving the game, the computer defends you with your whole army. When you come back you see the result and get a reward for every victory.' : 'Open a campaign so that your army can defend.' : 'Off: nobody can attack you while you are away, and there is no reward.'}</small></div>${btn('ad', on ? 'On' : 'Off', '', on ? 'on' : '')}</div></div>
  ${L.length ? `<div><h3>Players who are away</h3>${L.map(b => `<div class="item"><div><h3>${esc(b.n)}</h3><small>${b.w ? esc(b.w) + ', ' : ''}power ${nf(b.pw)}, ${PL(num(b.f.men), 'troops')}${b.c ? `, clan: ${esc(b.c.n)}` : ''}. The computer defends their army</small></div>${btn('hitb', 'Attack', b.u, 'go', S ? b.c && b.c.i === myC()?.i ? 'Your clan mate' : hitWait(b.u) || 0 : 'Open a campaign first')}</div>`).join('')}</div>` : ''}`;
}
act.ad = () => { store.ad = store.ad === 0 ? 1 : 0; persist(1); render(); basePut().catch(() => toast('Not saved, check the internet', 1)); };
act.hitb = u => { const t = baseL.find(b => b.u === u); if (!t?.f || !S || (t.c && t.c.i === myC()?.i)) return; const w = hitWait(u); if (w) return toast(w, 1); spd = 0; const G = { ...t.f, name: t.n }, A = baseForce(); A.name = store.nick || 'Commander'; const y = Math.max(A.y, G.y), b = Battle.create({ seed: Math.floor(Math.random() * 9999) + 1, bi: ['field', 'mount', 'snow', 'steppe'][Math.floor(Math.random() * 4)], A, B: G.men >= 1000 ? cut(G, .8) : G, fort: defBase(y) + t.h }); if (G.men >= 1000) b.rs = { B: { f: cut(G, .2) } }; FB = { b, side: 'A', mode: 'base', tu: { u, n: t.n }, tr: 0 }; enter(); };
function netRoom() {
  if (!FB || !nr) return; const p = nr.peers().find(p => !p.sameTab && p.kind !== 'agent'); if (!p) { if (FB.met && FB.b && !FB.b.win && Date.now() - FB.seen > 6000) lostPeer(); return; } FB.met = 1; FB.seen = Date.now(); const d = p.presence;
  if (FB.mode === 'guest') { if (!FB.b && d.init) { const i = d.init, A = validF(i.A), B = validF(i.B); if (!A || !B) return; FB.b = Battle.create({ seed: clamp(+i.seed || 1, 1, 1e5), bi: ['field', 'mount', 'snow', 'steppe', 'jungle', 'desert'].includes(i.bi) ? i.bi : 'field', A, B, duel: 1 }); enter(); } if (FB.b && d.s) { FB.live = 1; FB.wait = +d.s.d || 0; Battle.unsnap(FB.b, d.s); if (FB.b.win && !FB.done) endFight(); } }
  else if (FB.b && !FB.b.win && d.q === 1) { FB.b.win = 'A'; FB.left = 1; if (!FB.done) endFight(); }
  else if (FB.b && d.o) for (const [id, o] of Object.entries(d.o)) if (Array.isArray(o) && FB.ord[id] !== o[0]) { FB.ord[id] = o[0]; const u = FB.b.u.find(u => u.id === +id && u.side === 'B'); if (!u || u.rt) continue; if (o[1] === 'm') { u.tg = 0; u.cr = null; u.tx = clamp(+o[2] || 0, 20, 1580); u.ty = clamp(+o[3] || 0, 25, 975); if (FB.wait > 0) { u.x = Math.max(u.tx, 1000); u.y = u.ty; u.tx = null; } } else if (o[1] === 't') { u.tg = +o[2] || 0; u.tx = null; } else if (o[1] === 's') { u.tg = 0; u.tx = null; } u.rs = o[1] === 's' ? null : u.st || u.rs; u.st = { a: 'att', f: 'fl', d: 'def' }[o[1]] || null; if (u.st) { u.tg = 0; u.tx = null; u.cr = null; } if (['line', 'wedge', 'sq'].includes(o[4])) u.fm = o[4]; }
}
/* rəqibin əlaqəsi kəsilsə, onun ordusunu kompüter idarə edir, döyüş bu cihazda davam edir */
function lostPeer() { if (!FB || FB.done || FB.solo) return; if (FB.b) { FB.solo = 1; FB.left = 1; if (FB.mode === 'guest') { FB.mode = 'host'; for (const u of FB.b.u) if (u.nx !== undefined) { u.x = u.nx; u.y = u.ny; } } FB.wait = Math.min(FB.wait || 0, 3); thinkAt = 0; facc = 0; nr?.leave().catch(() => { }); nr = null; bar(); toast('The rival left: the computer defends their army', 1); } else { leave(); toast('The rival left the room', 1); } }
function leave() { nr?.leave().catch(() => { }); nr = null; FB = null; Net.set({ ac: null, ch: null }); announce(); }

/* ---------- idarəetmə ---------- */
function enter() {
  const mineA = FB.side !== 'B'; Battle.COL.A = mineA ? '#d8392b' : '#2f6fa8'; Battle.COL.B = mineA ? '#2f6fa8' : '#d8392b'; // oyunçu həmişə qırmızıdır
  $('toasts').innerHTML = '';  fsel.clear(); FB.sp = FB.mode === 'host' || FB.mode === 'guest' ? .5 : fsp; FB.pause = false; FB.trM = false; more = false; if (FB.tr) FB.b.tr = []; { const net = FB.mode === 'host' || FB.mode === 'guest'; for (const u of FB.b.u) if (net || u.side === FB.side) u.st = net || FB.tr ? 'def' : 'att'; } FB.deploy = FB.mode !== 'host' && FB.mode !== 'guest'; if (FB.deploy) FB.b.man = FB.side; if (FB.mode === 'host') FB.wait = 20; $('fight').hidden = false; fsize(); const small = fw < 700; fv.k = small ? Math.max(fh / 1000, .55) : Math.min(fw / 1600, fh / 1000); fv.x = small ? (FB.side === 'A' ? 330 : 1250) : 800; fv.y = 500; ffit(); boxMode = false; flast = performance.now(); bar(); hud();
}
function fsize() { const r = $('fst').getBoundingClientRect(); fw = r.width; fh = r.height; fc.width = fw * dpr; fc.height = fh * dpr; ffit(); }
function ffit() { fv.k = clamp(fv.k, Math.min(fw / 1600, fh / 1000), 2.4); const hx = fw / 2 / fv.k, hy = fh / 2 / fv.k; fv.x = hx > 800 ? 800 : clamp(fv.x, hx, 1600 - hx); fv.y = hy > 500 ? 500 : clamp(fv.y, hy, 1000 - hy); }
const pickU = (L, x, y) => L.map(u => [u, Math.hypot(u.x - x, u.y - (TYPES[u.k].air ? 26 : 0) - y)]).filter(q => q[1] < Math.max(38, 30 / fv.k)).sort((p, q) => p[1] - q[1])[0]?.[0];
const wx = e => { const r = fc.getBoundingClientRect(); return [(e.clientX - r.left - fw / 2) / fv.k + fv.x, (e.clientY - r.top - fh / 2) / fv.k + fv.y]; };
const mine = () => FB.b.u.filter(u => u.side === FB.side && !u.out && !u.rt);
// səngərlər: avtomatik olaraq ən öndəki piyadanın yerində qazılır
function dig(b, side, n) { b.tr ??= []; for (const u of b.u.filter(u => u.side === side && u.k === 'inf').sort((p, q) => Math.abs(p.y - 500) - Math.abs(q.y - 500))) if (n > 0 && !b.tr.some(q => Math.hypot(q.x - u.x, q.y - u.y) < 60)) { b.tr.push({ x: u.x, y: u.y, s: side }); n--; } return n; }
function autoTr() { FB.tr = dig(FB.b, FB.side, FB.tr); }
let more = false;
const zone = x => FB.side === 'A' ? Math.min(x, 560) : Math.max(x, 1000);
function order(o) {
  const b = FB.b; if (!fsel.size) return; const guest = FB.mode === 'guest', early = FB.deploy || (FB.mode === 'host' && FB.wait > 0);
  if (early && o.x !== undefined) { Battle.cmd(b, fsel, o); for (const u of b.u) if (fsel.has(u.id) && u.tx !== null) { u.x = zone(u.tx); u.y = u.ty; u.tx = null; } return; }
  Battle.cmd(b, fsel, o); if (guest) { FB.os++; for (const u of b.u) if (fsel.has(u.id)) FB.ord[u.id] = [FB.os, u.st ? { att: 'a', fl: 'f', def: 'd' }[u.st] : u.tg ? 't' : u.tx !== null ? 'm' : 's', u.tg || Math.round(u.tx || 0), Math.round(u.ty || 0), u.fm]; nr?.presence({ o: { ...FB.ord } }).catch(() => { }); }
  FB.ping = o.x !== undefined ? [o.x, o.y, performance.now()] : FB.ping;
}
{ const pt = new Map(); let mv = 0, pin = 0, start = null, lt = 0, pan = false, drag = null;
  fc.addEventListener('contextmenu', e => e.preventDefault());
  fc.addEventListener('pointerdown', e => { if (!FB?.b) return; fc.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) { mv = 0; start = wx(e); const u = e.button === 0 && !boxMode && !FB.trM && !FB.svM ? pickU(mine(), ...start) : null; drag = u; pan = !u && (e.button === 1 || (e.pointerType !== 'mouse' && !boxMode)); } else { fbox = null; drag = null; FB.arrow = null; } });
  fc.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p || !FB?.b) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) fv.k *= d / pin; pin = d; fv.x -= dx / 2 / fv.k; fv.y -= dy / 2 / fv.k; ffit(); } else if (drag) { if (mv > 14) { if (!fsel.has(drag.id)) { fsel.clear(); fsel.add(drag.id); bar(); } FB.arrow = [drag.x, drag.y, ...wx(e)]; } } else if (pan) { fv.x -= dx / fv.k; fv.y -= dy / fv.k; ffit(); } else if (mv > 10 && e.buttons !== 2) fbox = [...start, ...wx(e)]; });
  const end = e => {
    const h = pt.delete(e.pointerId); pin = 0; if (!h || !FB?.b || e.type === 'pointercancel') { fbox = null; drag = null; if (FB) FB.arrow = null; return; } const b = FB.b;
    if (FB.arrow) { const [, , x, y] = FB.arrow; FB.arrow = null; drag = null; const en = pickU(b.u.filter(u => u.side !== FB.side && !u.out && !u.rt), x, y); en && !FB.deploy ? order({ tg: en.id }) : order({ x, y }); return; } drag = null;
    if (FB.trM && FB.deploy) { const [x, y] = wx(e); if (mv < 14) { b.tr.push({ x: zone(x), y: clamp(y, 50, 950), s: FB.side }); if (--FB.tr <= 0) FB.trM = false; bar(); hud(); } return; }
    if (FB.svM && mv < 14) { const [x, y] = wx(e), n = Battle.salvo(b, FB.side, x, y); if (n) FB.svM = false; else toast('The guns do not reach that far, choose a closer place', 1); bar(); return; }
    if (fbox) { const [a, c, d, f] = fbox; fbox = null; if (!e.shiftKey) fsel.clear(); for (const u of mine()) if (u.x > Math.min(a, d) - 12 && u.x < Math.max(a, d) + 12 && u.y > Math.min(c, f) - 12 && u.y < Math.max(c, f) + 12) fsel.add(u.id); boxMode = false; bar(); return; }
    if (mv > 12 || pt.size) return; const [x, y] = wx(e), near = L => pickU(L, x, y);
    const m = e.button === 2 ? null : near(mine()), en = near(b.u.filter(u => u.side !== FB.side && !u.out && !u.rt)); const now = performance.now();
    if (m && !(en && fsel.size && Math.hypot(en.x - x, en.y - y) < Math.hypot(m.x - x, m.y - y))) { if (now - lt < 350) for (const u of mine()) { if (u.k === m.k) fsel.add(u.id); } else if (e.shiftKey) fsel.has(m.id) ? fsel.delete(m.id) : fsel.add(m.id); else { fsel.clear(); fsel.add(m.id); } lt = now; bar(); }
    else if (en && fsel.size && !FB.deploy) order({ tg: en.id }); else if (fsel.size) order({ x, y });
  };
  fc.addEventListener('pointerup', end); fc.addEventListener('pointercancel', end);
  fc.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = wx(e), k = fv.k; fv.k *= Math.exp(-e.deltaY / 600); ffit(); fv.x += (x - fv.x) * (1 - k / fv.k); fv.y += (y - fv.y) * (1 - k / fv.k); ffit(); }, { passive: false }); }
function bar() {
  if (!FB?.b) return; const cats = [...new Set(mine().map(u => TYPES[u.k].cat))], on = FB.mode === 'host' || FB.mode === 'guest', SHORT = { inf: 'Infantry', arm: E && FB.b.f[FB.side].y < 1916 ? 'Cavalry' : 'Armour', art: 'Artillery', aa: 'HHM', air: 'Aviation', uav: 'Drones' };
  const M = mine(), sl = M.filter(u => fsel.has(u.id)), L = sl.length ? sl : M, same = L.length && L.every(u => u.st === L[0].st) ? L[0].st : null, def = !!FB.b.tr;
  const O = [['att', def ? 'Counterattack' : 'Attack'], ['fl', 'Flank'], ['def', 'Hold']];
  $('fplay').hidden = FB.deploy || on || !!FB.b.win; playB($('fplay'), !FB.pause);
  $('fbar').innerHTML = `<div class="ctl">${FB.deploy ? btn('fgo', 'Start battle', '', 'go') : on ? '' : btn('fspd', `Speed ${FB.sp * 2}×`)}${FB.deploy && (FB.tr > 0 || FB.trM) ? btn('ftr', `Dig trench (${FB.tr})`, '', FB.trM ? 'on' : '') : ''}${!FB.deploy && !on && Battle.guns(FB.b, FB.side).length ? btn('fsv', 'Volley', '', FB.svM ? 'on' : '') : ''}${!FB.deploy && FB.b.rs?.[FB.side] ? btn('fres', `Send reserve<br><small>${PL(num(FB.b.rs[FB.side].f.men), 'troops')}</small>`, '', 'go') : ''}${!FB.deploy && FB.mode === 'war' ? btn('ftalk', 'Deal') : ''}</div>
  <div class="ord">${O.map(([k, l]) => btn('fst', l, k, same === k ? 'on' : '')).join('')}${btn('fback', 'Retreat')}</div>
  <div class="grp"><span>${sl.length ? `Under command: ${PL(sl.length, 'units')}` : 'Under command: all'}</span>${btn('fnone', 'Everyone', '', sl.length ? '' : 'on')}${cats.map(c => btn('fsel', SHORT[c], c, sl.length && sl.length < M.length && sl.every(u => TYPES[u.k].cat === c) ? 'on' : '')).join('')}${btn('fmore', more ? 'Close' : 'More', '', more ? 'on' : '')}</div>
  ${more ? `<div class="grp">${btn('fbox', 'Select with a box', '', boxMode ? 'on' : '')}${btn('fm', 'Line', 'line')}${btn('fm', 'Wedge', 'wedge')}${btn('fm', 'Square', 'sq')}${btn('fstop', 'Halt')}${btn('fquit', on ? 'Surrender' : 'Leave battle')}</div>` : ''}`;
}
/* döyüşün ortasında anlaşma */
function talks() { const b = FB.b, o = FB.side === 'A' ? 'B' : 'A', me = Battle.sum(b, FB.side), he = Battle.sum(b, o); return E.terms({ foe: FB.P.foe, p: FB.P.p, att: FB.P.att, r: me / Math.max(1, he), lost: 1 - he / b.s0[o] }); }
Object.assign(act, {
  ftalk() {
    const b = FB?.b; if (!b || b.win || FB.mode !== 'war') return; if (b.t < 8) return toast('You need to fight a little before talks', 1); FB.pz = FB.pause; FB.pause = true; bar(); const L = talks();
    dialog(`<h2>Deal in battle</h2><p>${L[0].cash > 0 || L[0].k === 'prov' ? 'You have the advantage and set the terms.' : L[0].k === 'stop' ? 'The enemy is ready to talk. If it loses a fifth and you have the advantage, it will pay too.' : 'The enemy has the upper hand and wants money to stop.'}</p>${L.map(x => `<div class="item"><div><h3>${esc(x.t)}</h3><small>${esc(x.d)}</small></div>${btn('fdeal', x.cash ? (x.cash > 0 ? '+' : '−') + usd(Math.abs(x.cash)) : 'Agree', x.k, x.cash < 0 ? '' : 'go', -x.cash > Math.max(0, S.m.cash))}</div>`).join('')}<small>The losses so far stay.</small><div class="row">${btn('fback2', 'Keep fighting')}</div>`);
  },
  fback2() { closeD(); if (FB) { FB.pause = !!FB.pz; bar(); } },
  fdeal(k) { const d = talks().find(x => x.k === k), b = FB?.b; if (!d || b.win || -d.cash > Math.max(0, S.m.cash)) return; closeD(); FB.deal = d; b.win = d.k === 'prov' || !FB.P.att ? FB.side : FB.side === 'A' ? 'B' : 'A'; endFight(); },
  fnone() { fsel.clear(); bar(); }, fgo() { if (FB.tr) autoTr(); FB.deploy = false; FB.trM = false; thinkAt = 0; bar(); hud(); }, fpause() { FB.pause = !FB.pause; bar(); }, fspd() { FB.sp = FB.sp >= 4 ? .5 : FB.sp * 2; fsp = store.fsp = FB.sp; bar(); }, fsel(v) { fsel.clear(); for (const u of mine()) if (v === 'all' || TYPES[u.k].cat === v) fsel.add(u.id); bar(); }, fbox() { boxMode = !boxMode; bar(); },
  fm(v) { if (!fsel.size) return toast('Select troops first', 1); order({ fm: v }); }, fstop: () => order({ stop: 1 }), fback() { if (!fsel.size && FB.b.rs) delete FB.b.rs[FB.side]; forAll({ back: 1 }); }, fres() { if (Battle.reinforce(FB.b, FB.side)) { Snd.play('horn'); toast('The reserve entered the battle'); } bar(); hud(); }, fst: v => forAll({ st: v }), fmore() { more = !more; bar(); }, fsv() { if (Battle.svWait(FB.b, FB.side) > 0) return toast('The guns are being loaded', 1); FB.svM = !FB.svM; bar(); hud(); }, ftr() { FB.trM = !FB.trM; bar(); hud(); },
  fquit() { FB.pause = true; dialog(`<h2>Leave the battle?</h2><p>${FB.mode === 'war' || FB.mode === 'reb' ? 'It will count as a defeat. The surviving troops will withdraw.' : 'The battle will end in defeat.'}</p><div class="row">${btn('fquit2', 'Leave', '', 'go')}${btn('fstay', 'Continue')}</div>`); }, fstay() { closeD(); FB.pause = false; bar(); }, fquit2() { closeD(); FB.b.win = FB.side === 'A' ? 'B' : 'A'; FB.quit = 1; if (FB.mode === 'host') sendSnap(); if (FB.mode === 'guest') nr?.presence({ q: 1 })?.catch(() => { }); endFight(); }
});
// heç nə seçilməyibsə, əmr hamıya gedir və seçim boş qalır
const forAll = o => { const none = !fsel.size; if (none) for (const u of mine()) fsel.add(u.id); order(o); if (none) fsel.clear(); bar(); };
const sendSnap = () => { const s = Battle.snap(FB.b); s.d = Math.max(0, Math.round(FB.wait || 0)); nr?.presence({ s }).catch(() => { }); };
function hud() {
  if (!FB?.b) return; { const e = FB.side === 'A' ? 'B' : 'A'; if (FB.b.ru?.[e] && !FB.er) { FB.er = 1; toast('The enemy sent in its reserve', 1); } if (FB.b.ru?.[FB.side] && !FB.mr && !busy) { FB.mr = 1; bar(); } } const b = FB.b, o = FB.side === 'A' ? 'B' : 'A', f = s => Battle.sum(b, s) / b.s0[s] * 100, men = s => num(b.u.reduce((t, u) => t + (u.side === s && u.k === 'inf' && !u.out ? u.n0 * u.s / u.s0 : 0), 0)), col = s => `background:${Battle.COL[s]}`, T = Math.max(0, b.tl - b.t);
  $('ftop').innerHTML = `<div class="l"><b>${esc(b.f[FB.side].name)}</b> <small>${men(FB.side)} infantry</small><div class="bar"><i style="width:${f(FB.side)}%;${col(FB.side)}"></i></div></div><div style="text-align:center"><b>${FB.deploy ? 'Formation' : FB.wait > 0 ? Math.ceil(FB.wait) : `${Math.floor(T / 60)}:${String(Math.floor(T % 60)).padStart(2, '0')}`}</b></div><div class="r"><b>${esc(b.f[o].name)}</b> <small>${men(o)} infantry</small><div class="bar"><i style="width:${f(o)}%;${col(o)}"></i></div></div>`;
  { const v = $('fbar').querySelector('[data-a=fsv]'), w = Math.ceil(Battle.svWait(b, FB.side)); if (v) { const t = w ? `Volley ${w}` : 'Volley'; if (v.textContent !== t) v.textContent = t; v.classList.toggle('go', !w && !FB.svM); } }
  $('ftip').textContent = FB.svM ? 'Tap where the guns should hit' : FB.trM ? `Tap the place for a trench. Left: ${FB.tr}` : FB.deploy ? (FB.b.tr ? 'Drag your troops to line them up, dig trenches, then press “Start battle”.' : 'You can drag your troops to line them up. Then press “Start battle”.') : FB.wait > 0 ? `The battle starts in ${PL(Math.ceil(FB.wait), 'seconds')}: line up your troops` : b.t < (fw > 700 ? 14 : 5) && !fsel.size ? 'Give orders below or drag a unit to its target' : b.t < 26 && fw > 700 ? (b.duel || FB.side === 'A' ? 'Strikes from the flank and from hills are stronger. Whoever holds the enemy flag for 12 seconds wins.' : 'Protect the flag. When time runs out, the defender wins.') : '';
}
function fightFrame(t) {
  if (!FB?.b) return; const b = FB.b, dt = Math.min(FB.mode === 'host' ? 1.2 : .15, (t - flast) / 1000); flast = t; const go = !b.win && !FB.deploy && (!FB.pause || FB.mode === 'host');
  if (FB.mode === 'guest') { for (const u of b.u) if (u.nx !== undefined) { u.x += (u.nx - u.x) * Math.min(1, dt * 9); u.y += (u.ny - u.y) * Math.min(1, dt * 9); } if (Date.now() - FB.seen > 12000 && !b.win) netRoom(); }
  else if (go) { if (FB.wait > 0) FB.wait -= dt; else { facc += dt * FB.sp; while (facc >= Battle.DT) { facc -= Battle.DT; if ((FB.mode !== 'host' || FB.solo) && b.t >= thinkAt) { thinkAt = b.t + 1.5; Battle.think(b, FB.side === 'A' ? 'B' : 'A', FB.side === 'B' || b.duel); } Battle.step(b); if (b.win) break; } } }
  if (FB.mode === 'host' && t - sentAt > 120) { sentAt = t; sendSnap(); }
  for (const i of fsel) { const u = b.u.find(u => u.id === i); if (!u || u.out || u.rt) fsel.delete(i); }
  if (go && !(FB.wait > 0)) Snd.battle(b, fv);
  Battle.draw(fx, b, fv, dpr, fw, fh, fsel, FB.side, { t: still ? 0 : t / 1000, k: fv.k, names: fv.k > 1.1, name: u => `${tname(u.k, b.f[u.side].y)} ${num(Math.max(1, u.n0 * u.s / u.s0))}` });
  if (FB.deploy || FB.wait > 0) { fx.fillStyle = '#ffffff1c'; FB.side === 'A' ? fx.fillRect(0, 0, 580, 1000) : fx.fillRect(980, 0, 620, 1000); }
  if (fbox) { fx.strokeStyle = '#fff'; fx.lineWidth = 2 / fv.k; fx.fillStyle = '#ffffff22'; const [a, c, d, f] = fbox; fx.fillRect(a, c, d - a, f - c); fx.strokeRect(a, c, d - a, f - c); }
  if (FB.arrow) { const [a, c, d, f] = FB.arrow, l = Math.atan2(f - c, d - a), z = 20 / Math.min(1, fv.k); fx.strokeStyle = fx.fillStyle = '#ffd98a'; fx.lineWidth = z / 3; fx.beginPath(); fx.moveTo(a, c); fx.lineTo(d, f); fx.stroke(); fx.beginPath(); fx.moveTo(d + Math.cos(l) * z, f + Math.sin(l) * z); fx.lineTo(d + Math.cos(l + 2.4) * z, f + Math.sin(l + 2.4) * z); fx.lineTo(d + Math.cos(l - 2.4) * z, f + Math.sin(l - 2.4) * z); fx.fill(); }
  if (FB.ping && t - FB.ping[2] < 500) { fx.strokeStyle = '#fff'; fx.lineWidth = 3; fx.beginPath(); fx.arc(FB.ping[0], FB.ping[1], 26 - (t - FB.ping[2]) / 25, 0, 7); fx.stroke(); }
  if (!FB.ht || t - FB.ht > 250) { FB.ht = t; hud(); }
  if (b.win && !FB.done && FB.mode !== 'guest') { if (FB.mode === 'host') sendSnap(); endFight(); }
}
function endFight() {
  const { b, side, mode, P, h } = FB, win = b.win === side, me = Battle.losses(b, side), fo = Battle.losses(b, side === 'A' ? 'B' : 'A'); FB.done = 1; fsel.clear(); Snd.play(FB.deal ? 'coin' : win ? 'win' : 'lose');
  const eqs = o => Object.entries(o.eq).filter(([, n]) => Math.round(n) > 0).map(([k, n]) => `${TYPES[k].name} ${nf(Math.round(n))}`).join(', ') || 'none'; let x = '', title = win ? 'Victory!' : 'Defeat';
  let ax = '';
  if (mode === 'war') {
    if (b.ru?.[side]) { P.men += P.rm; for (const k in P.re) P.eq[k] = (P.eq[k] || 0) + P.re[k]; P.tot = full(P); }
    const T = P.tot, part = (L, g) => ({ men: Math.round(L.men * g.men / Math.max(1, T.men)), eq: Object.fromEntries(Object.entries(L.eq).map(([k, n]) => [k, n * (g.eq[k] || 0) / Math.max(1e-9, T.eq[k] || 0)])) }), all = { men: me.men, eq: { ...me.eq } };
    for (const h of P.hp) if (h.on) { const l = part(all, h.G); E.hurt(h.o, l, P.att ? 5 : 2); ax += `<p>${esc(E.nm(h.o))} fought beside you and lost ${num(l.men)}.</p>`; } Object.assign(me, part(all, P));
    const r = E.settle({ p: P.p, foe: P.foe, att: P.att, win, lossMe: me, lossFoe: fo, deal: FB.deal?.k === 'prov' ? null : FB.deal }), n = E.P(P.p)[0]; ownDirty = dirty = true; E.tick(); if (S.over !== 'lost') E.tick();
    title = r.end === 'fall' && win ? `${E.nm(P.foe)} surrendered!` : win ? (P.att ? (r.end === 'nuke' ? 'Forced peace' : `${n} is yours`) : `${n} was defended`) : P.att ? 'The attack failed' : `${n} was lost`; if (FB.deal && FB.deal.k !== 'prov' && r.end !== 'lostp') title = FB.deal.peace ? 'Peace was made' : 'A deal was made'; const d = Object.entries(r.dm).filter(x => x[1][1] > 0);
    x = `<p>${num(r.back)} of the wounded will return in 6 weeks.${d.length ? ` Equipment that can be repaired: ${d.map(([k, v]) => `${TYPES[k].name} ${nf(v[1])}`).join(', ')}.` : ''}</p>`; if (r.took.length) x += `<p>Surrendered without a fight: ${r.took.map(j => esc(E.P(j)[0])).join(', ')}.</p>`; if (FB.deal?.cash) x = `<p>${FB.deal.cash > 0 ? 'The enemy paid you' : 'You paid'}: ${usd(Math.abs(FB.deal.cash))}</p>` + x; x += ax; { const Q = Object.entries(r.loot.eq); if (!(FB.deal && FB.deal.k !== 'prov') && (r.loot.cash > 0 || Q.length)) x = `<div class="quest"><h3>Loot: ${usd(r.loot.cash)}</h3><span>${Q.length ? Q.map(([k, [a, d]]) => `${TYPES[k].name} ${nf(a + d)}${d ? ` (${nf(d)} damaged)` : ''}`).join(', ') : 'No equipment was captured'}</span></div>` + x; } if (r.sp) x = spT(r.sp) + x; tab = 'war'; if (win && r.end === 'fall') store.xp++; save(1);
  } else if (mode === 'reb') { const r = E.rebEnd(FB.rp, win, me, fo.men); title = win ? 'The revolt was put down' : 'The rebels held out'; x = `<p>${num(r.back)} of the wounded will return in 6 weeks.${win ? ' The province will stay calm for a while.' : ' Attack again with more troops or make concessions.'}</p>`; ownDirty = dirty = true; save(1);
  } else if (mode === 'hist') { if (win) store['h' + h.id + side] = 1; title = win ? (side === 'B' ? 'You changed history!' : 'History repeated itself') : title; x = `<p>What really happened: ${h.txt}</p>`; persist(1); }
  else if (mode === 'host' || mode === 'guest') { if (FB.left) x = `<p>${FB.solo ? 'After the rival left, the computer commanded their army.' : 'The rival left the battle.'}</p>`; if (FB.own && FB.solo && FB.pu) report(FB.pu, 'left', win, me, fo); else if (FB.own && win && FB.pu && !FB.left) report(FB.pu, 'duel', win, me, fo); if (FB.own && win && FB.pu) x += `<p class="good">${esc(String(FB.foe || 'Rival'))} joins the clan “${esc(myC()?.n || '')}”.</p>`; if (!win) setTimeout(baseSync, 4000); if (win) { store.wins++; if (S) { const g = E.SC.pol[S.me].val * .02 * klanK(); S.m.cash += g; x += `<p>Reward: ${usd(g)}</p>`; save(1); } } }
  else if (mode === 'base') { report(FB.tu.u, 'hit', win, me, fo); title = win ? `${FB.tu.n} was defeated!` : 'The attack was beaten off'; x = `<p>${esc(FB.tu.n)} was away and the computer defended their army. They will see the result when they come back.</p>`; if (win) { x += `<p class="good">${esc(FB.tu.n)} joins the clan “${esc(myC()?.n || '')}”.</p>`; store.wins++; if (S) { const g = E.SC.pol[S.me].val * .02 * klanK(); S.m.cash += g; x += `<p>Reward: ${usd(g)}</p>`; save(1); } } }
  dialog(`<h2>${esc(title)}</h2>${tbl([['Your losses', num(me.men)], ['Your equipment losses', eqs(me)], ['Rival\'s losses', num(fo.men)], ['Rival\'s equipment losses', eqs(fo)], ...(b.dm?.[side].art > 0 ? [['Hit by your artillery', `${nf(b.dm[side].art / b.dm[side].all * 100)}% of the losses`]] : [])])}${x}<div class="row">${mode === 'war' && P.att && win && S.over !== 'lost' ? btn('next', 'Go to the next province', P.foe, 'go') : ''}${mode === 'war' && d0() ? btn('fend', 'Repair equipment', 'eq') : ''}${btn('fend', 'Close', '', mode === 'war' ? '' : 'go')}</div>`);
}
const d0 = () => S && Object.values(S.m.inv).some(v => v.d > 0);
act.fend = v => { const war = FB?.mode === 'war' || FB?.mode === 'reb'; const on = FB && (FB.mode === 'host' || FB.mode === 'guest'); if (on) setTimeout(() => leave(), 600); else FB = null; if (on) FB.done = 1; $('fight').hidden = true; closeD(); size(); if (S) { if (v) tab = v; if (finish()) return; if (S.ev && !holdOn()) return raid(); if (war && spd0) { spd = spd0; spd0 = 0; last = performance.now(); } } render(1); };
act.next = v => { act.fend(); const f = +v; if (!inMod()) { if (E.warWith(S.me, f)) { const L = E.provs(f).filter(p => !E.canAttack(p)); if (L.length) { sel = L.map(p => [p, strength(E.garrisonOf(p))]).sort((a, b) => a[1] - b[1])[0][0]; const s = shp[sel]; view.x = s.c[0]; view.y = s.c[1]; fit(); dirty = true; tab = 'prov'; pv = 'prov'; render(1); return; } } tab = 'war'; render(1); } };
function fightInit() { if ([.5, 1, 2, 4].includes(store.fsp)) fsp = store.fsp; setInterval(() => { const t = performance.now(); if (FB?.b && (FB.mode === 'host' || FB.mode === 'guest') && !$('fight').hidden && t - flast > 400) fightFrame(t); }, 200); new ResizeObserver(() => { if (!$('fight').hidden) fsize(); }).observe($('fst')); setInterval(() => { if (Net.state === 'on' && !FB) announce(); baseNews(); if (Net.bases() && !FB && Date.now() - baseAt > (tab === 'fight' ? 30000 : 120000)) baseSync(); if (FB && nr) netRoom(); }, 4000); }


/* city.js */
// Paytaxtın içi: binaları tikmək, yüksəltmək, yerini dəyişmək və şəhəri bəzəmək
let CT = null; // {p, sel: xana, mode: '' | 'move' | 'dec', br: seçilmiş bəzək, tab: 'b' | 'd'}
document.body.insertAdjacentHTML('beforeend', '<section id="city" hidden aria-label="Inside the capital"><header id="cttop"></header><div id="ctst"><canvas id="ctc" aria-label="Plan of the city. You can also choose buildings from the list below"></canvas><p id="cttip"></p><div id="ctz"><button data-a="ctz" data-v="1" aria-label="Zoom in">+</button><button data-a="ctz" data-v="-1" aria-label="Zoom out">−</button></div></div><div id="ctp"></div></section>');
const ctc = $('ctc'), ctx2 = ctc.getContext('2d'), CTV = { x: 0, y: 0, k: 1 }; let ctw = 0, cth = 0, ctWk = '', ctImg = null, ctImgS = '', ctAt = 0;
const TW = 46, TH = 24; // xananın yarım eni və hündürlüyü
/* ---------- üslublar və paytaxtların öz görünüşü ----------
   Mövzu H: w divar, d tünd hissə, r dam, k dam növü (dome | gable | flat | onion | pagoda | cone | yurt), g yer rəngləri, t ağac növü, snow, mod: müasir */
const CST = [['Eastern', '#dcbf8c', '#a8875a', '#2f8f86', 'dome'], ['European', '#e2d6bf', '#8a6a4a', '#a84a35', 'gable'], ['Modern', '#c9d6dc', '#6f8592', '#4f7185', 'flat'], ['Winter', '#9c7752', '#5d4530', '#eef4f7', 'gable']];
const CRF = ['', '#a84a35', '#2f8f86', '#3f66a8', '#7a4a8f', '#c9992e', '#3b3b40'], CRN = ['As in the style', 'Red', 'Turquoise', 'Blue', 'Purple', 'Gold', 'Black'];
const CWL = ['', '#f0eadc', '#dcbf8c', '#c98a6a', '#b9c6cc', '#d9a7a0', '#a9b88f'], CWN = ['As in the style', 'White', 'Sand', 'Brick', 'Grey', 'Pink', 'Green'];
const CGR = [['Meadow', '#7c9a55', '#728f4d'], ['Sand', '#d2b67c', '#c8ab70'], ['Stone', '#a39d90', '#999386'], ['Snow', '#e3ebef', '#d5e0e6']];
const CREG = { // bölgə üslubları
  xez: ['#dfc594', '#a98a5c', '#c8a56c', 'flat', ['#b9b07a', '#aea56f'], 'sham'], ana: ['#efe5d0', '#a88f6c', '#b5563a', 'gable', ['#93a260', '#889757'], 'sham'], fars: ['#d8b988', '#9d7a4c', '#2e9a94', 'dome', ['#c2ad78', '#b7a26e'], 'sham'], arab: ['#e6cf9f', '#b0925f', '#d8bd88', 'flat', ['#d9bf87', '#cfb47c'], 'palm'],
  rus: ['#ece3d2', '#8f5a45', '#3f8f63', 'onion', ['#dfe8ec', '#d2dde3'], 'fir'], avr: ['#ead9bb', '#7d5a3e', '#a94c34', 'gable', ['#7f9f58', '#749450'], 'tree'], asi: ['#c9543c', '#7d2f24', '#4b5a57', 'pagoda', ['#86a562', '#7b9a59'], 'tree'], hin: ['#dd9e74', '#a5613f', '#f0e3cb', 'dome', ['#b3ab66', '#a8a05d'], 'palm'],
  afr: ['#c98f5b', '#8d5a34', '#b79a55', 'cone', ['#c4a75f', '#b99c56'], 'acac'], lat: ['#ecc06a', '#b0703c', '#b9532f', 'gable', ['#7fa657', '#749b4e'], 'palm'], ame: ['#e9e4d8', '#9a5b46', '#5d6a72', 'flat', ['#7ea45c', '#739952'], 'tree'], dag: ['#d3b69a', '#94705a', '#a05a45', 'cone', ['#90a366', '#85985d'], 'fir'], boz: ['#f1ead9', '#b8854a', '#5b8fb0', 'yurt', ['#b8b168', '#ada65f'], 'fir'], sim: ['#c8643f', '#5b3a2c', '#3f4a50', 'gable', ['#dfe8ec', '#d2dde3'], 'fir'] };
const CISO = { xez: 'AZE', ana: 'TUR ALB BIH XKX MKD CYP', fars: 'IRN AFG TJK TKM UZB PAK', boz: 'KAZ KGZ MNG', dag: 'GEO ARM', rus: 'RUS BLR UKR', arab: 'DZA TUN LBY EGY MAR ESH MRT SDN SAU ARE QAT KWT BHR OMN YEM IRQ SYR JOR ISR PSE LBN DJI', sim: 'NOR SWE FIN ISL', ame: 'USA CAN AUS NZL', hin: 'IND BGD NPL BTN LKA MDV' };
const ctReg = p => { const [, c, x, y] = E.P(p); for (const k in CISO) if (CISO[k].includes(c)) return k; return x < -30 ? 'lat' : x > 60 ? 'asi' : y < 34 ? 'afr' : 'avr'; };
// simvollar: ölkə → [[hansı ildən, çəkiliş, ad], …], sonuncu uyğun gələn seçilir. Ad üzrə olanlar əyalət paytaxtları üçündür
const CLM = {
  AZE: [[1100, 'qala', 'Maiden Tower'], [2012, 'baku', 'Maiden Tower and Flame Towers']], TUR: [[1300, 'mosque', 'Great Mosque'], [1953, 'anit', 'Anıtkabir']], IRN: [[1400, 'tac', 'Arched palace'], [1971, 'azadi', 'Azadi Tower']], RUS: [[1561, 'basil', 'Saint Basil\'s Cathedral']], FRA: [[1250, 'cath', 'Notre-Dame'], [1889, 'eiffel', 'Eiffel Tower']], GBR: [[1100, 'fort', 'Tower of London'], [1859, 'ben', 'Big Ben']], USA: [[1800, 'capitol', 'Capitol']], DEU: [[1791, 'gate', 'Brandenburg Gate']], ITA: [[80, 'colos', 'Colosseum']], GRC: [[-432, 'parth', 'Parthenon']], EGY: [[-2500, 'pyram', 'Pyramids of Giza']],
  CHN: [[1420, 'pagoda', 'Temple of Heaven']], JPN: [[1400, 'pagoda', 'Senso-ji pagoda'], [1958, 'eiffel', 'Tokyo Tower']], KOR: [[1395, 'pagoda', 'Gyeongbokgung Palace']], PRK: [[1400, 'pagoda', 'Old pagoda']], IND: [[1648, 'taj', 'White mausoleum'], [1931, 'arch', 'India Gate']], KAZ: [[1997, 'bayt', 'Baiterek']], UZB: [[1420, 'regis', 'Registan']], ARE: [[2007, 'tall', 'Skyscraper']], MYS: [[1998, 'twin', 'Petronas Towers']], SAU: [[2002, 'tall', 'Kingdom Tower']], IRQ: [[-2100, 'zig', 'Ziggurat']], MEX: [[200, 'zig', 'Pyramid of the Sun']], GTM: [[200, 'zig', 'Maya pyramid']], ARG: [[1936, 'obel', 'Obelisk']], THA: [[1400, 'stupa', 'Golden stupa']], MMR: [[1000, 'stupa', 'Golden stupa']], LKA: [[-200, 'stupa', 'Great Stupa']], NPL: [[500, 'stupa', 'Boudhanath stupa']], KHM: [[1150, 'stupa', 'Angkor tower']], GEO: [[1000, 'church', 'Ancient Georgian church']], ARM: [[618, 'church', 'Ancient Armenian church']], UKR: [[1037, 'basil', 'Saint Sophia Cathedral']], MLI: [[1300, 'mud', 'Mud mosque']], BRA: [[1960, 'crown', 'Cathedral of Brasília']], ESP: [[1100, 'cath', 'Great cathedral']], TWN: [[2004, 'tall', 'Taipei 101']], CZE: [[1400, 'ben', 'Prague clock tower']], AUS: [[1988, 'tall', 'Flag Tower']]
};
const CLN = { 'Istanbul': [[537, 'mosque', 'Hagia Sophia']], 'City of St. Petersburg': [[1883, 'basil', 'Church of the Savior']], 'East Azerbaijan (Tabriz)': [[1465, 'regis', 'Blue Mosque']], 'Samarkand': [[1420, 'regis', 'Registan']], 'Xizang': [[1645, 'zig', 'Potala Palace']] };
const CLR = { xez: ['fort', 'Ancient fortress'], ana: ['mosque', 'Great Mosque'], fars: ['regis', 'Arched mosque'], arab: ['mosque', 'Great Mosque'], rus: ['basil', 'Domed church'], avr: ['cath', 'Great cathedral'], asi: ['pagoda', 'Pagoda'], hin: ['taj', 'White temple'], afr: ['mud', 'Mud fortress'], lat: ['cath', 'Great cathedral'], ame: ['obel', 'Monument column'], dag: ['church', 'Mountain church'], boz: ['yurt', 'Great tent'], sim: ['stave', 'Wooden church'] };
function ctLand(p) { const P = E.P(p), y = E.year(), L = (CLN[P[0]] || (P[7] ? CLM[P[1]] : null) || []).filter(x => y >= x[0]).at(-1); if (L) return { k: L[1], n: L[2] }; const r = ctReg(p), o = y < 650 && 'xez ana fars arab'.includes(r) ? ['zig', 'Ancient temple'] : y < 1000 && 'avr rus lat sim'.includes(r) ? ['fort', 'Ancient fortress'] : y < 1600 && r === 'ame' ? ['fort', 'Ancient fortress'] : CLR[r]; return { k: o[0], n: o[1] }; }
const ctNm = (p, k) => k === 'abi' ? ctLand(p).n : E.ctName(k);
function ctTheme(C, p) { const G = CREG[ctReg(p)], own = !(C.st >= 0 && C.st < 4), s = own ? G : CST[C.st], g = C.gr >= 0 && C.gr < 4 ? CGR[C.gr].slice(1) : G[4], snow = C.gr === 3 || (!(C.gr >= 0 && C.gr < 4) && G[4][0] === '#dfe8ec'); return { w: CWL[C.wl] || s[1 - +own], d: s[2 - +own], r: CRF[C.rf] || s[3 - +own], k: s[4 - +own], g, t: G[5], snow, lit: C.st === 3 || snow, mod: C.st === 2, new: E.year() >= 1950, sea: E.P(p)[6] && !['TUR', 'DEU'].includes(E.P(p)[1]), hill: 'dag fars xez sim'.includes(ctReg(p)) }; }
let H = null; // çəkilən şəhərin mövzusu
const ctShade = (h, f) => { const n = parseInt(h.slice(1), 16), g = v => clamp(Math.round(v * f), 0, 255); return `rgb(${g(n >> 16)},${g(n >> 8 & 255)},${g(n & 255)})`; };
const ctHex = (h, f) => { const n = parseInt(h.slice(1), 16), g = v => clamp(Math.round(v * f), 0, 255); return '#' + ((1 << 24) + (g(n >> 16) << 16) + (g(n >> 8 & 255) << 8) + g(n & 255)).toString(16).slice(1); };
const ctXY = i => { const c = i % E.CN - 4, r = Math.floor(i / E.CN) - 4; return [(c - r) * TW, (c + r) * TH]; };

/* ---------- əsas formalar ---------- */
function ctPoly(p, f) { ctx2.beginPath(); p.forEach(([x, y], i) => i ? ctx2.lineTo(x, y) : ctx2.moveTo(x, y)); ctx2.closePath(); ctx2.fillStyle = f; ctx2.fill(); }
function ctEl(x, y, a, b, f, s = 0, e = 7) { ctx2.fillStyle = f; ctx2.beginPath(); ctx2.ellipse(x, y, a, b, 0, s, e); ctx2.fill(); }
const ctLn = (x, y, X, Y, c, w = 1.5) => { ctx2.strokeStyle = c; ctx2.lineWidth = w; ctx2.beginPath(); ctx2.moveTo(x, y); ctx2.lineTo(X, Y); ctx2.stroke(); };
const ctSh = (x, y, w) => ctPoly([[x - w, y], [x, y + w * .55], [x + w * 1.75, y + w * .1], [x + w * .75, y - w * .5]], '#1a203038'); // kölgə
function ctBox(x, y, w, h, c1) { const d = w * TH / TW; ctPoly([[x - w, y], [x, y + d], [x, y + d - h], [x - w, y - h]], ctShade(c1, .9)); ctPoly([[x + w, y], [x, y + d], [x, y + d - h], [x + w, y - h]], ctShade(c1, .66)); ctPoly([[x - w, y - h], [x, y + d - h], [x + w, y - h], [x, y - d - h]], c1); if (w >= 7 && h >= 8) { const b = Math.min(5, h * .22); ctPoly([[x - w, y], [x, y + d], [x, y + d - b], [x - w, y - b]], '#0000001a'); ctPoly([[x + w, y], [x, y + d], [x, y + d - b], [x + w, y - b]], '#00000024'); ctLn(x - w, y - h, x, y + d - h, '#ffffff3d', 1); ctLn(x, y + d - h, x + w, y - h, '#ffffff26', 1); ctLn(x, y + d - h, x, y + d, '#ffffff2b', 1); } }
function ctPyr(x, y, w, h, c1) { const d = w * TH / TW; w *= 1.12; ctPoly([[x - w, y], [x, y + d * 1.12], [x, y - h]], c1); ctPoly([[x + w, y], [x, y + d * 1.12], [x, y - h]], ctShade(c1, .7)); }
function ctDome(x, y, r, c1, tip = 1) { ctEl(x, y, r, r * .48, ctShade(c1, .72), 0, Math.PI); ctx2.fillStyle = c1; ctx2.beginPath(); ctx2.moveTo(x - r, y); ctx2.bezierCurveTo(x - r * 1.12, y - r * .9, x - r * .3, y - r * 1.12, x, y - r * 1.45); ctx2.bezierCurveTo(x + r * .3, y - r * 1.12, x + r * 1.12, y - r * .9, x + r, y); ctx2.fill(); ctx2.fillStyle = '#0000002b'; ctx2.beginPath(); ctx2.moveTo(x + r, y); ctx2.bezierCurveTo(x + r * 1.12, y - r * .9, x + r * .3, y - r * 1.12, x, y - r * 1.45); ctx2.bezierCurveTo(x + r * .55, y - r * .8, x + r * .5, y - r * .3, x + r * .3, y + r * .3); ctx2.fill(); ctEl(x - r * .42, y - r * .55, r * .13, r * .3, '#ffffff59'); if (tip) { ctx2.fillStyle = '#f0c94f'; ctx2.fillRect(x - 1, y - r * 1.45 - 7, 2, 8); } }
function ctOnion(x, y, r, c1) { ctx2.fillStyle = c1; ctx2.beginPath(); ctx2.moveTo(x - r * .7, y); ctx2.bezierCurveTo(x - r * 1.7, y - r * 1.1, x - r * .3, y - r * 1.7, x, y - r * 2.6); ctx2.bezierCurveTo(x + r * .3, y - r * 1.7, x + r * 1.7, y - r * 1.1, x + r * .7, y); ctx2.fill(); ctx2.fillStyle = '#00000026'; ctx2.beginPath(); ctx2.moveTo(x + r * .7, y); ctx2.bezierCurveTo(x + r * 1.7, y - r * 1.1, x + r * .3, y - r * 1.7, x, y - r * 2.6); ctx2.quadraticCurveTo(x + r * .5, y - r, x + r * .15, y); ctx2.fill(); ctEl(x - r * .5, y - r * .9, r * .13, r * .35, '#ffffff66'); ctLn(x, y - r * 2.5, x, y - r * 2.6 - 7, '#f0c94f', 1.6); ctLn(x - 2.5, y - r * 2.6 - 4, x + 2.5, y - r * 2.6 - 4, '#f0c94f', 1.4); }
function ctCyl(x, y, r, h, c1, r2 = r) { const g = ctx2.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, ctShade(c1, .82)); g.addColorStop(.32, ctShade(c1, 1.06)); g.addColorStop(1, ctShade(c1, .55)); ctx2.fillStyle = g; ctx2.beginPath(); ctx2.moveTo(x - r, y); ctx2.ellipse(x, y, r, r * .5, 0, Math.PI, 0, true); ctx2.lineTo(x + r2, y - h); ctx2.lineTo(x - r2, y - h); ctx2.fill(); ctEl(x, y - h, r2, r2 * .5, c1); }
function ctCone(x, y, r, h, c1) { ctx2.fillStyle = c1; ctx2.beginPath(); ctx2.moveTo(x - r, y); ctx2.ellipse(x, y, r, r * .5, 0, Math.PI, 0, true); ctx2.lineTo(x, y - h); ctx2.fill(); ctx2.fillStyle = '#0000002e'; ctx2.beginPath(); ctx2.moveTo(x, y - h); ctx2.lineTo(x + r, y); ctx2.ellipse(x, y, r, r * .5, 0, 0, Math.PI / 2.2); ctx2.fill(); }
function ctGab(x, y, w, h, c1, wl) { // iki yamaclı dam: qabaq divarın üçbucağı, qar və qıraqları ilə
  const d = w * TH / TW, o = 1.14, W = w * o, D = d * o, mx = x - w / 2, my = y + d / 2, rx = x + W / 2 * 1.02, ry = y - D / 2; ctPoly([[x - w, y], [x, y + d], [mx, my - h]], ctShade(wl, .9)); ctPoly([[x + W * .03, y + D], [x + W, y + 1], [rx, ry - h], [mx - 2, my - h + 1]], ctShade(c1, .74)); ctPoly([[x - W, y], [mx - 2, my - h + 1], [rx, ry - h], [x, y - D]], c1);
  ctLn(mx - 2, my - h + 1, rx, ry - h, ctShade(c1, 1.18), 2); ctLn(x - W, y + 1, mx - 2, my - h + 1, ctShade(H.d, .8), 2.2); ctLn(mx - 2, my - h + 1, x + W * .03, y + D, ctShade(H.d, .8), 2.2); for (const s of [.25, .5, .75]) ctLn(mx - 2 + (x - W - mx + 2) * s, my - h + 1 + (y - my + h - 1) * s, rx + (x - rx) * s, ry - h + (y - D - ry + h) * s, '#00000018', 1); for (const s of [.3, .55, .8]) ctLn(mx + (x + W * .03 - mx) * s, my - h + (D / 2 + h) * s, rx + (x + W - rx) * s, ry - h + (D / 2 + h) * s, '#0000001f', 1); if (H.snow) { ctPoly([[x - W * .72, y - h * .3], [mx - 2, my - h + 1], [rx, ry - h], [x + W * .14, y - D - h * .2]], '#f4f8fb'); ctPoly([[mx - 2, my - h + 1], [rx, ry - h], [rx + W * .16, ry - h * .62], [mx + W * .14, my - h * .6]], '#dbe6ee'); }
}
function ctWin(x, y, w, h, n, lit, m = 3) { const d = w * TH / TW, a = Math.max(1.6, w / m / 5), b = Math.min(7, h / n * .5); for (let f = 0; f < n; f++) for (let k = 0; k < m; k++) { const t = (k + .5) / m, wy = -h * (f + .76) / n; ctPoly([[x - w + w * t - a, y + d * t - d * a / w + wy], [x - w + w * t + a, y + d * t + d * a / w + wy], [x - w + w * t + a, y + d * t + d * a / w + wy + b], [x - w + w * t - a, y + d * t - d * a / w + wy + b]], lit ? '#ffd277' : '#3a4a55'); ctLn(x - w + w * t - a - .7, y + d * t - d * a / w + wy + b + .8, x - w + w * t + a + .7, y + d * t + d * a / w + wy + b + .8, '#ffffff8c', 1.2); ctLn(x - w + w * t, y + d * t + wy, x - w + w * t, y + d * t + wy + b, lit ? '#a8743480' : '#aebcc470', .8); ctPoly([[x + w * t - a, y + d - d * t + d * a / w + wy], [x + w * t + a, y + d - d * t - d * a / w + wy], [x + w * t + a, y + d - d * t - d * a / w + wy + b], [x + w * t - a, y + d - d * t + d * a / w + wy + b]], lit ? '#f2b552' : '#28353e'); ctLn(x + w * t - a - .7, y + d - d * t + d * a / w + wy + b + .8, x + w * t + a + .7, y + d - d * t - d * a / w + wy + b + .8, '#ffffff52', 1.2); } }
const ctDoor = (x, y, w, c = '#4b3322') => { const d = w * TH / TW; ctPoly([[x - w * .58, y + d * .42], [x - w * .36, y + d * .64], [x - w * .36, y + d * .64 - 9], [x - w * .47, y + d * .53 - 12], [x - w * .58, y + d * .42 - 9]], c); ctLn(x - w * .58, y + d * .42 - 9, x - w * .47, y + d * .53 - 12.6, '#ffffff80', 1.2); ctLn(x - w * .47, y + d * .53 - 12.6, x - w * .36, y + d * .64 - 9, '#ffffff80', 1.2); ctPoly([[x - w * .64, y + d * .42 + 1], [x - w * .36, y + d * .7 + 1], [x - w * .44, y + d * .78 + 1.6], [x - w * .72, y + d * .5 + 1.6]], '#d9d1c0'); };
function ctFire(x, y, s, t) { const u = still ? 0 : Math.sin(t / 90 + x) * 1.6 * s, g = ctx2.createRadialGradient(x, y - 6 * s, 1, x, y - 6 * s, 26 * s); g.addColorStop(0, '#ffb54080'); g.addColorStop(1, '#ff7a2000'); ctEl(x, y - 6 * s, 26 * s, 26 * s, g); for (const [a, h, c] of [[6, 20, '#f2571f'], [4.2, 14, '#ff9a2b'], [2.4, 8, '#ffe48a']]) { ctx2.fillStyle = c; ctx2.beginPath(); ctx2.moveTo(x - a * s, y); ctx2.quadraticCurveTo(x - a * 1.2 * s, y - h * .5 * s, x + u, y - h * s); ctx2.quadraticCurveTo(x + a * 1.2 * s, y - h * .5 * s, x + a * s, y); ctx2.quadraticCurveTo(x, y + 3 * s, x - a * s, y); ctx2.fill(); } }
function ctSmoke(x, y, t) { if (still) return; for (let i = 0; i < 3; i++) { const u = ((t / 1900 + i / 3 + x * .01 + 20) % 1); ctEl(x + u * 9, y - u * 26, 2.5 + u * 5, 2.2 + u * 4, `rgba(235,238,240,${.42 * (1 - u)})`); } }
function ctFlag(x, y, h, c1, t, em) { ctx2.fillStyle = '#4b4132'; ctx2.fillRect(x - 1, y - h, 2, h); const s = still ? 0 : Math.sin(t / 300 + x) * 1.5; if (em && ctImg?.complete && ctImg.naturalWidth) ctx2.drawImage(ctImg, x + 1, y - h + s * .5, 20, 14); else ctPoly([[x + 1, y - h], [x + 17, y - h + 2 + s], [x + 17, y - h + 10 + s], [x + 1, y - h + 9]], c1); }
function ctTree(x, y, s, k = H.t) {
  ctEl(x + 6 * s, y + 1, 9 * s, 3.6 * s, '#1a203030'); const sn = H.snow; if (k === 'palm') { ctLn(x, y, x + 2 * s, y - 19 * s, '#8a6640', 2.6 * s); for (const [a, b] of [[-11, 3], [-8, -5], [0, -8], [9, -5], [12, 3], [3, 6]]) { ctx2.strokeStyle = b > 0 ? '#4c7a37' : '#639447'; ctx2.lineWidth = 3 * s; ctx2.beginPath(); ctx2.moveTo(x + 2 * s, y - 19 * s); ctx2.quadraticCurveTo(x + (2 + a * .6) * s, y - (23 - b * .3) * s, x + (2 + a) * s, y - (19 - b) * s); ctx2.stroke(); } return; }
  if (k === 'sham') { ctEl(x, y - 14 * s, 4.6 * s, 14 * s, '#3f6b3c'); ctEl(x - 1.4 * s, y - 16 * s, 1.8 * s, 10 * s, '#5b8a4c'); return; } if (k === 'acac') { ctLn(x, y, x, y - 14 * s, '#6d4d2e', 2.4 * s); ctEl(x, y - 16 * s, 13 * s, 4.6 * s, '#6f8a3a'); ctEl(x - 2 * s, y - 18 * s, 9 * s, 3 * s, '#8aa54c'); return; }
  if (k === 'tree') { ctLn(x, y, x, y - 9 * s, '#6d4d2e', 3 * s); ctEl(x, y - 15 * s, 8.5 * s, 8 * s, '#4d7d3a'); ctEl(x - 2.5 * s, y - 18 * s, 5.5 * s, 5 * s, '#6a9c4c'); return; }
  ctx2.fillStyle = '#5d452e'; ctx2.fillRect(x - 1.5 * s, y - 5 * s, 3 * s, 6 * s); for (let i = 0; i < 3; i++) ctCone(x, y - (4 + i * 7) * s, (9 - i * 2) * s, 12 * s, sn ? ['#a9c0cf', '#c6d7e2', '#eaf2f7'][i] : ['#3b6a45', '#47794e', '#588b5b'][i]);
}
/* damın növü üsluba görə: x, y divarın üstü */
function ctRoof(x, y, w, h, k = H.k, wl = H.w) {
  const r = H.r; if (k === 'gable') return ctGab(x, y, w, h * 1.1, r, wl); if (k === 'dome') { ctBox(x, y, w * 1.05, 2.5, ctHex(wl, 1.05)); ctDome(x, y - 3, w * .56, r); } else if (k === 'onion') { ctPyr(x, y, w, h * .45, r); ctCyl(x, y - h * .3, w * .2, 7, wl); ctOnion(x, y - h * .3 - 6, w * .3, '#e0b23c'); } else if (k === 'cone') { ctCone(x, y + 2, w * 1.02, h * 1.25, r); for (const s of [.35, .65]) ctEl(x, y + 2 - h * 1.25 * s, w * (1 - s), w * .5 * (1 - s), '#00000014'); } else if (k === 'yurt') ctDome(x, y + 1, w * .75, wl, 0);
  else if (k === 'pagoda') { const d = w * TH / TW, W = w * 1.35, D = d * 1.35; ctPoly([[x - W, y - 3], [x - w * .5, y + d * .62], [x, y + D], [x, y - h * .8], [x - w * .3, y - h * .4]], r); ctPoly([[x + W, y - 3], [x + w * .5, y + d * .62], [x, y + D], [x, y - h * .8], [x + w * .3, y - h * .4]], ctShade(r, .7)); ctLn(x - W, y - 3, x - w * .5, y + d * .62, '#d9b04a', 1.4); ctLn(x - w * .5, y + d * .62, x, y + D, '#d9b04a', 1.4); }
  else { ctBox(x, y, w * 1.06, 3, ctHex(wl, 1.06)); ctBox(x, y - 3, w * .86, .5, r); ctBox(x, y - 3, w * .98, 1.2, ctHex(wl, .82)); ctPoly([[x - w * .84, y - 4.2], [x, y + w * .44 - 4.2], [x + w * .84, y - 4.2], [x, y - w * .44 - 4.2]], r); if (H.new) ctUnit(x, y - 4, w); if (H.mod) ctBox(x + w * .2, y - 4, w * .25, 5, H.d); else { ctBox(x - w * .3, y - 3, w * .22, 5, wl); } }
  if (H.snow && k !== 'onion' && k !== 'yurt') ctEl(x, y - h * .72, w * .28, w * .13, '#f7fbfd');
}
function ctHouse(x, y, w, h, o = {}) { const wl = o.w || H.w, n = Math.max(1, Math.round(h / 13)); ctSh(x, y, w); if (H.k === 'yurt' && !o.box) { ctCyl(x, y, w * .8, h * .8, wl); ctEl(x, y - h * .4, w * .81, w * .4, H.r + '99', 0, Math.PI); ctDoor(x + w * .1, y, w * .9, H.d); return ctRoof(x, y - h * .8, w, h); } if (H.k === 'cone' && ctReg(CT.p) === 'afr' && !o.box) { ctCyl(x, y, w * .75, h, wl); ctDoor(x + w * .05, y, w * .85); return ctRoof(x, y - h, w * .95, w); } ctBox(x, y, w, h, wl); if (H.k === 'gable' || H.k === 'pagoda') { const d = w * TH / TW; ctLn(x - w, y - h * .5, x, y + d - h * .5, H.d, 1.8); ctLn(x, y + d - h * .5, x + w, y - h * .5, ctHex(H.d, .75), 1.8); for (const s of [-1, 0, 1]) ctLn(x + s * w, y + (s ? 0 : d), x + s * w, y + (s ? 0 : d) - h, H.d, 1.8); } ctCrs(x, y, w, h); for (const s of [-1, 1]) ctFc(x, y, w, s, 0, 1, 0, 2.6, s < 0 ? ctHex(H.d, .95) : ctHex(H.d, .7)); if (!o.nw) ctWin(x, o.up ? y - h * .34 : y, w, o.up ? h * .66 : h, o.up ? Math.max(1, n - 1) : n, H.lit || o.lit, o.m || 2); if (!o.nd) ctDoor(x, y, w);
  if (o.bal && h > 15) { const v = h * .46; ctFc(x, y, w, 1, .22, .8, v, v + 1.6, '#e9e0cc'); for (let i = 0; i < 6; i++) ctFc(x + 1.6, y + 1.2, w, 1, .22 + i * .11, .235 + i * .11, v + 1, v + 5, ctHex(H.d, .7)); ctFc(x + 1.6, y + 1.2, w, 1, .22, .8, v + 5, v + 6, ctHex(H.d, .85)); }
  for (const s of [-1, 1]) ctFc(x, y, w, s, 0, 1, h - 2.4, h, '#0000002e'); ctRoof(x, y - h, w, w * .8, o.k, wl); if (o.c && H.k === 'gable') ctChm(x + w * .34, y - h - w * .42, o.t, o.sm); }
function ctTower(x, y, w, h, c) { // müasir bina: şüşə zolaqlar, vestibül, geri çəkilən üst mərtəbələr
  ctSh(x, y, w * 1.2); const g = H.lit ? '#e8b45c' : '#48677a', q = h > 34 ? h * .72 : h, part = (Y, W, Hh) => { ctBox(x, Y, W, Hh, c); const n = Math.max(2, Math.round(Hh / 6.4)); for (let i = 0; i < n; i++) { const a = Hh * (i + .28) / n, b = Hh * (i + .82) / n; ctFc(x, Y, W, -1, .08, .92, a, b, g); ctFc(x, Y, W, 1, .08, .92, a, b, ctHex(g, .72)); const z = Math.abs(i * 7 + Math.round(x + 60)) % 4; ctFc(x, Y, W, -1, .1 + z * .2, .26 + z * .2, a, b, '#ffd277'); ctFc(x, Y, W, 1, .7 - z * .2, .86 - z * .2, a, b, '#e0aa4e'); } for (const u of [.36, .64]) { ctFc(x, Y, W, -1, u - .02, u + .02, 0, Hh, ctHex(c, .92)); ctFc(x, Y, W, 1, u - .02, u + .02, 0, Hh, ctHex(c, .7)); } };
  part(y, w, q); ctFc(x, y, w, -1, .3, .7, 0, 5, '#2c3c46'); ctBox(x, y - q, w * 1.05, 1.6, ctHex(c, 1.08)); let Y = y - q - 1.6, W = w; if (q < h) { W = w * .72; part(Y, W, h - q); Y -= h - q; ctBox(x, Y, W * 1.05, 1.6, ctHex(c, 1.08)); Y -= 1.6; } ctUnit(x, Y, W); }

/* ---------- paytaxtların simvolları ---------- */
const ctMin = (x, y, h, c = '#efe6d2') => { ctCyl(x, y, 3.4, h, c, 2.6); ctCyl(x, y - h * .66, 4.6, 2, c); ctCone(x, y - h, 3.6, 11, H.k === 'dome' ? H.r : '#6b7f8c'); };
const ctArch = (x, y, w, h, c) => { ctx2.fillStyle = c; ctx2.beginPath(); ctx2.moveTo(x - w, y); ctx2.lineTo(x - w, y - h * .55); ctx2.quadraticCurveTo(x - w, y - h * .85, x, y - h); ctx2.quadraticCurveTo(x + w, y - h * .85, x + w, y - h * .55); ctx2.lineTo(x + w, y); ctx2.fill(); };
function ctFlame(x, y, w, h, l, t) { const g = ctx2.createLinearGradient(0, y, 0, y - h); const u = still ? 0 : Math.sin(t / 420 + x) * .08; g.addColorStop(0, '#ffd15c'); g.addColorStop(clamp(.3 + u, 0, 1), '#f2702b'); g.addColorStop(clamp(.62 + u, 0, 1), '#5d8fb5'); g.addColorStop(1, '#a9d0e6'); ctx2.fillStyle = g; ctx2.beginPath(); ctx2.moveTo(x - w, y); ctx2.bezierCurveTo(x - w * 1.5, y - h * .45, x - w * .5 * l, y - h * .75, x + w * .55 * l, y - h); ctx2.bezierCurveTo(x + w * (l > 0 ? 1.1 : .2), y - h * .7, x + w * 1.45, y - h * .4, x + w, y); ctx2.ellipse(x, y, w, w * .45, 0, 0, Math.PI); ctx2.fill(); for (let i = 1; i < 9; i++) ctLn(x - w * (1.12 - i * .085), y - h * i / 10, x + w * (1.12 - i * .07), y - h * i / 10, '#ffffff38', 1); ctLn(x + w * .15, y + w * .4, x + w * .5 * l, y - h * .96, '#ffffff66', 1.2); }
const CLD = {
  qala(x, y, t) { ctSh(x, y, 24); ctEl(x, y + 2, 34, 17, '#b79a68'); ctCyl(x + 17, y + 2, 7, 56, '#cda974'); ctCyl(x, y, 19, 62, '#d9b984', 17.5); for (let i = 1; i < 15; i++) { ctx2.strokeStyle = i % 2 ? '#8a693d80' : '#f3dcae70'; ctx2.lineWidth = 1.3; ctx2.beginPath(); ctx2.ellipse(x, y - i * 4.1, 18.8 - i * .1, 9, 0, 0, Math.PI); ctx2.stroke(); } for (const [a, b] of [[-7, 22], [3, 36], [-4, 50]]) { ctx2.fillStyle = '#4a3720'; ctx2.fillRect(x + a, y - b + 6, 3, 6); } for (let i = 0; i < 7; i++) { const a = Math.PI * (i + .5) / 7; ctBox(x + Math.cos(a) * 16, y - 62 + Math.sin(a) * 8, 2.6, 5, '#e2c591'); } ctFire(x, y - 64, .8, t); },
  baku(x, y, t) { ctEl(x, y - 16, 44, 18, '#7f935a'); ctFlame(x - 27, y - 20, 11, 82, 1, t); ctFlame(x + 27, y - 20, 11, 78, -1, t); ctFlame(x + 2, y - 28, 12, 98, 1, t); ctx2.save(); ctx2.translate(x, y + 5); ctx2.scale(.72, .72); CLD.qala(0, 0, t); ctx2.restore(); },
  mosque(x, y) { ctSh(x, y, 34); for (const [a, b] of [[-36, -4], [0, -24]]) ctMin(x + a, y + b, 64); ctBox(x, y, 30, 16, '#eadfc8'); ctWin(x, y, 30, 16, 1, 0, 4); ctDoor(x, y, 28); ctBox(x, y - 16, 21, 9, '#eadfc8'); for (const [a, b] of [[-16, 0], [16, 0], [0, 9]]) ctDome(x + a, y - 17 + b, 7, '#7d93a0', 0); ctDome(x, y - 26, 17, '#7d93a0'); for (const [a, b] of [[36, -4], [0, 20]]) ctMin(x + a, y + b, 64); },
  regis(x, y) { ctSh(x, y, 32); ctBox(x, y, 32, 18, '#d9b884'); ctDome(x + 13, y - 20, 12, '#2fa3a0'); ctPoly([[x - 30, y + 3], [x - 4, y + 17], [x - 4, y - 38], [x - 30, y - 52]], '#dfc08c'); ctPoly([[x - 27, y + 1], [x - 7, y + 12], [x - 7, y - 35], [x - 27, y - 46]], '#2c7fa3'); ctx2.save(); ctx2.transform(1, .54, 0, 1, x - 17, y + 7); ctArch(0, 0, 7.5, 38, '#143f57'); ctx2.restore(); for (let i = 0; i < 9; i++) ctEl(x - 26 + i * 2.4, y - 42 + i * 1.25, 1, 1, '#f4d774'); ctMin(x - 34, y, 62, '#3b9aa0'); ctMin(x - 1, y + 19, 62, '#3b9aa0'); },
  tac(x, y, t) { CLD.regis(x, y, t); },
  azadi(x, y) { ctSh(x, y, 24); ctEl(x, y + 3, 36, 18, '#86a45c'); const c = '#f1ede2'; ctPoly([[x - 30, y + 8], [x - 17, y + 14], [x - 7, y - 26], [x - 10, y - 66], [x, y - 68]], c); ctPoly([[x + 30, y + 8], [x + 17, y + 14], [x + 7, y - 26], [x + 10, y - 66], [x, y - 68]], ctShade(c, .75)); ctPoly([[x - 10, y - 66], [x + 10, y - 66], [x + 8, y - 24], [x, y - 34], [x - 8, y - 24]], ctShade(c, .9)); for (let i = 0; i < 6; i++) ctLn(x - 7, y - 60 + i * 5, x + 7, y - 60 + i * 5, '#4b8fb8', 1.4); },
  anit(x, y, t) { ctSh(x, y, 36); ctBox(x, y + 2, 38, 6, '#c9b78f'); ctBox(x, y - 4, 31, 24, '#dcc79a'); for (let i = 0; i < 6; i++) { const f = (i + .5) / 6; ctx2.fillStyle = '#5b4a30'; ctx2.fillRect(x - 31 + 31 * f - 1.5, y + 16 * f - 25, 3.4, 20); ctx2.fillStyle = '#41351f'; ctx2.fillRect(x + 31 * f - 1.5, y + 12 - 16 * f - 25, 3.4, 20); } ctBox(x, y - 28, 33, 4, '#e8d6ac'); ctFlag(x + 34, y + 4, 56, '#d8392b', t, 1); },
  basil(x, y) { ctSh(x, y, 30); ctBox(x, y, 28, 12, '#b5533c'); const C = [[0, -10, 7, 34, '#3f8f63'], [-20, -2, 6, 26, '#3c6fb0'], [20, -2, 6, 26, '#d8a02e'], [-10, 6, 5.5, 20, '#c9473a'], [11, 6, 5.5, 20, '#4a9a6b']]; ctCyl(x, y - 12, 8, 34, '#f0e7d6'); ctCone(x, y - 46, 9, 26, '#b5533c'); ctOnion(x, y - 68, 4.5, '#e6b93f'); for (const [a, b, r, h, c] of C) { ctCyl(x + a, y - 8 + b, r, h, '#c8604a'); for (const s of [.3, .7]) ctEl(x + a, y - 8 + b - h * s, r, r * .5, '#f0e7d6', 0, Math.PI); ctOnion(x + a, y - 8 + b - h, r * 1.15, c); } },
  eiffel(x, y) { ctSh(x, y, 24); const c = '#8a6a48'; for (const [s, f] of [[-1, 1], [1, .75]]) for (const o of [0, 7]) { ctx2.strokeStyle = ctShade(c, f); ctx2.lineWidth = 3.4; ctx2.beginPath(); ctx2.moveTo(x + s * (28 - o), y + 6 + o * .6); ctx2.quadraticCurveTo(x + s * 7, y - 30, x + s * 1.2, y - 104); ctx2.stroke(); } for (const [h, w] of [[24, 19], [48, 10]]) ctBox(x, y - h, w, 5, c); for (let i = 0; i < 9; i++) { const w = 7.5 * (1 - i / 9.5); ctLn(x - w, y - 54 - i * 5.6, x + w, y - 59 - i * 5.6, c, 1); ctLn(x + w, y - 54 - i * 5.6, x - w, y - 59 - i * 5.6, c, 1); } ctx2.strokeStyle = c; ctx2.lineWidth = 3; ctx2.beginPath(); ctx2.arc(x, y + 6, 18, Math.PI * 1.08, Math.PI * 1.92); ctx2.stroke(); ctLn(x, y - 100, x, y - 114, c, 2); },
  ben(x, y) { ctSh(x, y, 24); ctBox(x + 16, y + 2, 22, 22, '#d3b680'); ctWin(x + 16, y + 2, 22, 22, 2, 0, 5); for (const s of [2, 16, 30]) ctPyr(x + s + 2, y - 20 + Math.abs(s - 16) * .3, 5, 14, '#5d6a63'); ctBox(x - 12, y + 2, 10, 72, '#dcc08a'); for (let i = 1; i < 7; i++) ctLn(x - 22 + i * 2.8, y + 2 + i * 1.4, x - 22 + i * 2.8, y - 48 + i * 1.4, '#a98c57', 1); ctx2.save(); ctx2.transform(1, .5, 0, 1, x - 17, y - 55); ctEl(0, 0, 4.4, 5, '#fdf7e2'); ctLn(0, 0, 0, -3.6, '#222', 1); ctLn(0, 0, 2.4, 1, '#222', 1); ctx2.restore(); ctEl(x - 7, y - 55, 3.6, 5, '#e3dabd'); ctPyr(x - 12, y - 70, 11, 26, '#4c5a55'); ctLn(x - 12, y - 94, x - 12, y - 104, '#e6b93f', 1.6); },
  capitol(x, y, t) { ctSh(x, y, 40); ctBox(x, y + 2, 40, 5, '#d9d5ca'); ctBox(x, y - 3, 34, 17, '#f4f1e8'); ctWin(x, y - 3, 34, 17, 1, 0, 6); ctBox(x, y - 20, 16, 6, '#f4f1e8'); ctCyl(x, y - 26, 13, 13, '#efebe0'); for (let i = 0; i < 7; i++) ctLn(x - 11 + i * 3.7, y - 22, x - 11 + i * 3.7, y - 36, '#b9b4a6', 1.2); ctDome(x, y - 39, 13, '#faf8f0', 0); ctCyl(x, y - 57, 2.6, 6, '#faf8f0'); ctLn(x, y - 62, x, y - 69, '#6d7a5c', 2); ctFlag(x + 30, y - 18, 24, '#d8392b', t, 1); },
  gate(x, y) { ctSh(x, y, 32); ctPoly([[x - 38, y - 6], [x + 24, y + 25], [x + 38, y + 18], [x - 24, y - 13]], '#cfc0a0'); for (let i = 0; i < 6; i++) { const a = x - 30 + i * 12, b = y - 6 + i * 6; ctCyl(a + 7, b - 3, 3, 34, '#c4b38d'); ctCyl(a, b, 3.2, 34, '#e3d3ae'); } ctPoly([[x - 36, y - 37], [x + 34, y - 2], [x + 34, y - 14], [x - 36, y - 49]], '#e3d3ae'); ctPoly([[x + 34, y - 2], [x + 46, y - 8], [x + 46, y - 20], [x + 34, y - 14]], '#b7a67f'); ctPoly([[x - 36, y - 49], [x + 34, y - 14], [x + 46, y - 20], [x - 24, y - 55]], '#efe2c3'); const c = '#4f8a72'; for (const s of [-6, 0, 6]) { ctEl(x + 3 + s, y - 41 + s * .5, 3, 5, c); ctEl(x + s, y - 47 + s * .5, 2.4, 2.4, c); } ctLn(x + 12, y - 38, x + 12, y - 56, c, 2.4); ctEl(x + 12, y - 58, 3, 3, c); },
  colos(x, y) { ctSh(x, y, 36); ctCyl(x, y + 2, 38, 26, '#d8b98a'); for (let f = 0; f < 2; f++) for (let i = 0; i < 11; i++) { const a = Math.PI * (i + .5) / 11, X = x + Math.cos(a) * 37, Y = y + 2 + Math.sin(a) * 18 - f * 12; ctArch(X, Y - 2, 2.4 * Math.sin(a) + .7, 9, '#5b4128'); } ctCyl(x + 8, y - 24, 29, 9, '#cfae7c'); ctEl(x, y - 24, 30, 13, '#8f6d43'); ctEl(x, y - 21, 23, 9, '#d9bd8e'); ctx2.strokeStyle = '#e9cfa2'; ctx2.lineWidth = 3; ctx2.beginPath(); ctx2.ellipse(x, y - 24, 37, 18, 0, 0, 7); ctx2.stroke(); },
  parth(x, y) { ctSh(x, y, 34); ctBox(x, y + 4, 38, 5, '#d6cab0'); ctBox(x, y - 1, 33, 3, '#e6dcc4'); ctBox(x, y - 4, 22, 24, '#a99a7c'); for (let i = 0; i < 7; i++) { const f = i / 6; ctCyl(x - 30 + 30 * f, y - 3 + 15 * f, 2.3, 26, '#f3ead5'); if (i) ctCyl(x + 30 * f, y + 12 - 15 * f, 2.3, 26, '#d2c6ab'); } ctBox(x, y - 28, 33, 5, '#efe5cd'); const r = H.r, s = H.snow; H.r = '#d9ccb0'; ctGab(x, y - 33, 32, 13, '#d9ccb0', '#efe5cd'); H.r = r; H.snow = s; },
  pyram(x, y) { ctSh(x, y, 44); for (const [a, b, w, h] of [[24, -14, 20, 30], [-6, -2, 34, 56], [30, 12, 13, 19]]) { ctPyr(x + a, y + b, w, h, '#e2c27f'); for (let i = 1; i < 7; i++) { const k = 1 - i / 7; ctLn(x + a - w * 1.12 * k, y + b - h * i / 7, x + a, y + b + w * .58 * k - h * i / 7, '#b8955480', 1); ctLn(x + a, y + b + w * .58 * k - h * i / 7, x + a + w * 1.12 * k, y + b - h * i / 7, '#8d6d3880', 1); } } ctBox(x - 22, y + 16, 7, 5, '#d9b872'); ctBox(x - 27, y + 13, 3, 11, '#d9b872'); },
  zig(x, y, t) { ctSh(x, y, 40); for (let i = 0; i < 5; i++) ctBox(x, y - i * 10, 38 - i * 7, 10, ['#c79f66', '#d1aa71', '#dab57d', '#e2c08a', '#e9ca97'][i]); ctPoly([[x - 24, y + 18], [x - 15, y + 22], [x - 4, y - 45], [x - 8, y - 47]], '#f0d6a6'); for (let i = 0; i < 12; i++) ctLn(x - 23 + i * 1.4, y + 13 - i * 5, x - 15 + i * .9, y + 17 - i * 5, '#a07c4a', 1); ctFire(x, y - 52, .9, t); },
  cath(x, y) { ctSh(x, y, 34); const w = '#d9cfbc'; H.mod || 0; ctBox(x + 10, y - 4, 24, 24, w); ctWin(x + 10, y - 4, 24, 24, 1, 1, 4); ctGab(x + 10, y - 28, 24, 20, '#6b7478', w); for (const [a, b] of [[-22, -3], [-3, 8]]) { ctBox(x + a, y + b, 9, 50, w); ctWin(x + a, y + b, 9, 50, 3, 1, 1); ctPyr(x + a, y + b - 50, 9, 22, '#59646a'); ctLn(x + a, y + b - 71, x + a, y + b - 79, '#e6b93f', 1.5); } ctEl(x - 13, y - 22, 4, 5, '#5a7fb0'); ctEl(x - 13, y - 22, 2, 2.6, '#f0c65a'); },
  fort(x, y, t) { ctSh(x, y, 34); const c = '#c9b08a'; for (const [a, b] of [[0, -17], [-32, 0]]) { ctCyl(x + a, y + b, 9, 32, c); ctCone(x + a, y + b - 32, 10, 15, H.r); } ctBox(x, y, 28, 20, c); ctBox(x, y - 20, 14, 24, ctHex(c, 1.08)); ctWin(x, y - 20, 14, 24, 2, 1, 2); ctDoor(x, y, 28); for (const [a, b] of [[32, 0], [0, 17]]) { ctCyl(x + a, y + b, 9, 32, c); ctCone(x + a, y + b - 32, 10, 15, H.r); } ctFlag(x, y - 44, 24, '#d8392b', t, 1); },
  pagoda(x, y) { ctSh(x, y, 30); ctBox(x, y + 3, 32, 6, '#cfc4ae'); const r = H.r; H.r = '#3f5f63'; for (let i = 0; i < 4; i++) { const w = 20 - i * 3.2, Y = y - 3 - i * 19; ctBox(x, Y, w, 13, '#c4432f'); ctWin(x, Y, w, 13, 1, 1, 3); ctRoof(x, Y - 13, w * 1.02, 13, 'pagoda'); } H.r = r; ctLn(x, y - 78, x, y - 98, '#e6b93f', 2.4); for (let i = 0; i < 3; i++) ctEl(x, y - 82 - i * 4, 3.4 - i * .7, 1.4, '#e6b93f'); },
  taj(x, y) { ctSh(x, y, 36); const w = '#f4f1ea'; ctBox(x, y + 3, 38, 6, '#e3ddd0'); for (const [a, b] of [[-36, -2], [0, -21]]) { ctCyl(x + a, y + b, 3, 48, w); ctDome(x + a, y + b - 48, 4, w, 0); } ctBox(x, y - 3, 24, 25, w); for (const s of [-1, 1]) { ctx2.save(); ctx2.transform(1, -s * .52, 0, 1, x + s * 12, y + 3); ctArch(0, 0, 6, 21, '#9fa9b5'); ctx2.restore(); } for (const s of [-1, 1]) ctDome(x + s * 14, y - 28, 5.5, w, 0); ctCyl(x, y - 28, 11, 6, w); ctDome(x, y - 34, 14, w); for (const [a, b] of [[36, -2], [0, 17]]) { ctCyl(x + a, y + b, 3, 48, w); ctDome(x + a, y + b - 48, 4, w, 0); } },
  arch(x, y) { ctSh(x, y, 26); ctBox(x, y + 2, 28, 5, '#cdb083'); ctBox(x, y - 3, 22, 52, '#d9b784'); for (const [s, c] of [[-1, '#6b4a2c'], [1, '#53381f']]) { ctx2.save(); ctx2.transform(1, -s * .52, 0, 1, x + s * 11, y + 3); ctArch(0, 0, 6.5, 38, c); ctx2.restore(); } ctBox(x, y - 52, 24, 4, '#e8cc9c'); ctBox(x, y - 56, 15, 6, '#d9b784'); },
  tall(x, y) { ctSh(x, y, 22); for (let i = 0; i < 6; i++) { const w = 17 - i * 2.4; ctBox(x, y - i * 17, w, 17, i % 2 ? '#8db4c9' : '#9cc3d6'); ctWin(x, y - i * 17, w, 17, 2, H.lit, 4); } ctLn(x, y - 100, x, y - 122, '#dfeaf0', 2.4); },
  twin(x, y) { for (const [a, b] of [[17, -7], [-17, 7]]) { ctSh(x + a, y + b, 14); for (let i = 0; i < 5; i++) { ctCyl(x + a, y + b - i * 17, 12 - i * 1.8, 17, '#b7c8d1'); for (let k = 1; k < 4; k++) ctEl(x + a, y + b - i * 17 - k * 4.2, 12 - i * 1.8, 6 - i * .9, '#4c667560', 0, Math.PI); } ctCone(x + a, y + b - 85, 4.5, 22, '#dfe8ec'); } ctPoly([[x - 8, y - 41], [x + 8, y - 48], [x + 8, y - 53], [x - 8, y - 46]], '#dfe8ec'); },
  bayt(x, y) { ctSh(x, y, 20); ctEl(x, y + 3, 32, 16, '#c9cfd2'); for (const s of [-13, -8, -3, 3, 8, 13]) { ctx2.strokeStyle = s > 0 ? '#b8c4ca' : '#eef3f5'; ctx2.lineWidth = 2.4; ctx2.beginPath(); ctx2.moveTo(x + s, y + 5); ctx2.bezierCurveTo(x + s * .3, y - 30, x + s * .4, y - 58, x + s * 1.35, y - 84); ctx2.stroke(); } ctEl(x, y - 80, 13, 13, '#e9b630'); ctEl(x - 4, y - 85, 4, 5, '#fff0b0'); ctEl(x, y - 74, 12, 5, '#a87a1660', 0, Math.PI); },
  church(x, y) { ctSh(x, y, 28); const w = '#d1a888'; ctBox(x, y + 3, 32, 4, '#a98d78'); ctBox(x, y - 1, 25, 23, w); ctWin(x, y - 1, 25, 23, 1, 0, 3); ctDoor(x, y - 1, 25); ctGab(x, y - 24, 25, 14, '#9a5f4a', w); ctCyl(x, y - 32, 10, 20, w); for (let i = 0; i < 5; i++) { ctx2.fillStyle = '#4b3327'; ctx2.fillRect(x - 8 + i * 3.7, y - 46 + Math.sin(i / 4 * Math.PI) * 4, 1.8, 10); } ctCone(x, y - 52, 11.5, 27, '#9a5f4a'); ctLn(x, y - 78, x, y - 88, '#e6b93f', 1.8); ctLn(x - 3, y - 84, x + 3, y - 84, '#e6b93f', 1.6); },
  obel(x, y) { ctSh(x, y, 16); ctBox(x, y + 3, 26, 5, '#d8d2c4'); ctBox(x, y - 2, 14, 7, '#e5dfd1'); ctPoly([[x - 8, y - 9], [x, y - 5], [x, y - 88], [x - 5, y - 90]], '#f3efe5'); ctPoly([[x + 8, y - 9], [x, y - 5], [x, y - 88], [x + 5, y - 90]], '#c0b9a9'); ctPyr(x, y - 90, 4.5, 11, '#f3efe5'); },
  stupa(x, y) { ctSh(x, y, 32); for (let i = 0; i < 3; i++) ctBox(x, y + 2 - i * 5, 34 - i * 6, 5, '#f2ead6'); ctDome(x, y - 12, 19, '#e6b437', 0); ctBox(x, y - 37, 6, 6, '#f2ead6'); for (let i = 0; i < 8; i++) ctCyl(x, y - 43 - i * 4.4, 5.6 - i * .62, 4.4, '#e6b437'); ctLn(x, y - 78, x, y - 90, '#fff0b0', 2); for (const [a, b] of [[-28, 2], [28, 2], [0, 16]]) { ctDome(x + a, y + b, 5, '#e6b437', 0); ctLn(x + a, y + b - 7, x + a, y + b - 15, '#e6b437', 2); } },
  mud(x, y) { ctSh(x, y, 34); const w = '#c98f58'; ctBox(x, y, 32, 24, w); for (const [a, b, h] of [[-25, 3, 44], [-13, 9, 54], [-1, 15, 44], [16, 7, 34], [31, 0, 34]]) { ctCyl(x + a, y + b, 6, h, w, 3.4); ctCone(x + a, y + b - h, 3.6, 9, w); for (let i = 1; i < 4; i++) ctLn(x + a - 8, y + b - h * i / 4.5, x + a + 8, y + b - h * i / 4.5, '#5b3a1d', 1.4); } },
  crown(x, y) { ctSh(x, y, 24); ctEl(x, y + 4, 32, 15, '#7fb3c9'); ctEl(x, y - 14, 15, 8, '#7fb0cf'); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, X = Math.cos(a), Y = Math.sin(a); ctx2.strokeStyle = Y > 0 ? '#fff' : '#cdd6da'; ctx2.lineWidth = 3; ctx2.beginPath(); ctx2.moveTo(x + X * 24, y + Y * 11); ctx2.quadraticCurveTo(x + X * 9, y - 26 + Y * 4, x + X * 21, y - 58 + Y * 9); ctx2.stroke(); } },
  yurt(x, y, t) { ctSh(x, y, 34); ctCyl(x, y, 34, 20, '#f3ecda'); for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; ctEl(x + Math.cos(a) * 33, y - 9 + Math.sin(a) * 16, 2.4, 4, '#b8452f'); } ctEl(x, y - 20, 35, 17.5, '#5b8fb0'); ctCone(x, y - 19, 33, 27, '#f7f1e2'); ctCyl(x, y - 41, 6, 4, '#b8854a'); ctDoor(x + 8, y - 2, 30, '#b8452f'); ctSmoke(x, y - 46, t); ctFlag(x + 34, y + 4, 44, '#d8392b', t, 1); },
  stave(x, y) { ctSh(x, y, 28); const w = '#6d4630'; for (let i = 0; i < 4; i++) { const W = 26 - i * 6; ctBox(x, y - i * 17, W, 11, w); if (!i) ctDoor(x, y, W, '#2b1a10'); ctPyr(x, y - 11 - i * 17, W * 1.05, 17, H.snow ? '#e8f0f4' : '#3e2b20'); } ctLn(x, y - 76, x, y - 92, '#3e2b20', 2); }
};

/* ---------- binaların xırda hissələri ---------- */
const ctFc = (x, y, w, s, u, U, v, V, c) => { const d = w * TH / TW, P = s < 0 ? (a, b) => [x - w + w * a, y + d * a - b] : (a, b) => [x + w * a, y + d - d * a - b]; ctPoly([P(u, v), P(U, v), P(U, V), P(u, V)], c); }; // divarın üstündə düzbucaqlı: s -1 sol, 1 sağ üz
const ctCrs = (x, y, w, h, g = 6) => { const d = w * TH / TW; ctx2.strokeStyle = '#00000017'; ctx2.lineWidth = 1; ctx2.beginPath(); for (let v = g; v < h - 2; v += g) { ctx2.moveTo(x - w, y - v); ctx2.lineTo(x, y + d - v); ctx2.lineTo(x + w, y - v); } ctx2.stroke(); }; // hörgü sıraları
function ctLot(x, y, c, tile = 1) { // binanın həyəti: səki, döşəmə və kənar daşı
  const a = 43, b = a * TH / TW, D = (r, k, f) => ctPoly([[x - a * r, y + k], [x, y + b * r + k], [x + a * r, y + k], [x, y - b * r + k]], f); D(1, 2.5, ctHex(c, .62)); D(1, 0, ctHex(c, 1.1)); D(.93, 0, c); if (!tile) return;
  ctx2.strokeStyle = '#00000014'; ctx2.lineWidth = 1; ctx2.beginPath(); for (const s of [-.62, -.31, 0, .31, .62]) { const p = a * .93, q = b * .93; ctx2.moveTo(x + (s - 1) * p / 2, y + (s + 1) * q / 2); ctx2.lineTo(x + (s + 1) * p / 2, y + (s - 1) * q / 2); ctx2.moveTo(x + (s - 1) * p / 2, y - (s + 1) * q / 2); ctx2.lineTo(x + (s + 1) * p / 2, y - (s - 1) * q / 2); } ctx2.stroke();
}
const ctGrs = () => H.snow ? '#dce7ec' : ctHex(H.g[0], .92), ctPav = () => H.snow ? '#c9cdd0' : H.new ? '#b9b3a6' : '#c4ab80';
function ctHdg(x, y, X, Y, n = 6) { const c = H.snow ? '#9fb8a6' : '#4d7b3b'; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = x + (X - x) * u, b = y + (Y - y) * u; ctEl(a, b + 1, 4.2, 2.6, '#1a203038'); ctEl(a, b - 1.6, 4, 3.6, c); ctEl(a - 1, b - 3, 2.2, 1.7, ctHex(c, 1.28)); } }
function ctCar(x, y, c, s = 1) { ctEl(x + 1, y + 3, 9 * s, 3.6 * s, '#0003'); for (const [a, b] of [[-4, 2.6], [2.6, 3.8]]) ctEl(x + a * s, y + b * s, 1.9 * s, 1.9 * s, '#23211e'); ctBox(x, y, 6.6 * s, 3.4 * s, c); ctBox(x - .8 * s, y - 3.2 * s, 4.2 * s, 2.8 * s, '#33444f'); ctBox(x - .8 * s, y - 6 * s, 4 * s, .8, c); }
function ctTrk(x, y, c, r) { ctEl(x + 1, y + 4, 13, 5, '#0003'); for (const [a, b] of [[-8, 2], [-2, 5], [6, 4]]) ctEl(x + a, y + b, 2.3, 2.3, '#23211e'); ctBox(x + 2, y - 1, 9, 9, c); ctBox(x - 6.5, y + 2.5, 4.4, 6, ctHex(c, 1.15)); ctFc(x - 6.5, y + 2.5, 4.4, -1, .15, .85, 2.8, 5, '#2c3c46'); if (r) { ctFc(x + 2, y - 1, 9, 1, .42, .58, 2, 7.5, r); ctFc(x + 2, y - 1, 9, 1, .28, .72, 4, 5.6, r); } }
const ctCrt = (x, y, s = 3.6, c = '#a9783f') => { ctBox(x, y, s, s * 1.5, c); ctFc(x, y, s, -1, 0, 1, s * .6, s * .85, ctHex(c, .72)); ctFc(x, y, s, 1, 0, 1, s * .6, s * .85, ctHex(c, .55)); };
const ctLmp = (x, y) => { ctLn(x, y, x, y - 14, '#39352d', 1.6); ctEl(x, y - 15.5, 5.5, 5.5, '#ffe08a38'); ctEl(x, y - 15.5, 2.2, 2.7, '#fff0b8'); };
const ctMan = (x, y, c, hat) => { ctEl(x + 1, y + 3.4, 2.8, 1.3, '#0003'); ctx2.fillStyle = c; ctx2.fillRect(x - 1.8, y - 4, 3.6, 7); ctEl(x, y - 6, 2, 2, '#e5bf98'); if (hat) ctEl(x, y - 7.3, 2.3, 1.4, hat); };
const ctChm = (x, y, t, sm) => { ctBox(x, y, 2.6, 10, ctHex(H.d, 1.05)); ctBox(x, y - 10, 3.3, 1.6, ctHex(H.d, .8)); if (sm) ctSmoke(x, y - 13, t); };
const ctArc = (x, y, w, s, n, h, c) => { const d = w * TH / TW; for (let i = 0; i < n; i++) { const u = (i + .5) / n, X = s < 0 ? x - w + w * u : x + w * u, Y = s < 0 ? y + d * u : y + d - d * u; ctx2.save(); ctx2.transform(1, s < 0 ? .52 : -.52, 0, 1, X, Y); ctArch(0, 0, w / n * .34, h, c); ctx2.restore(); } }; // tağlar
const ctAwn = (x, y, w, s, u, U, v, c) => { const d = w * TH / TW, P = s < 0 ? (a, b, o) => [x - w + w * a - o * .5, y + d * a - b + o * .5] : (a, b, o) => [x + w * a + o * .5, y + d - d * a - b + o * .5], n = 6; for (let i = 0; i < n; i++) { const a = u + (U - u) * i / n, b = u + (U - u) * (i + 1) / n; ctPoly([P(a, v, 0), P(b, v, 0), P(b, v - 4, 8), P(a, v - 4, 8)], i % 2 ? '#f6eedc' : c); } }; // zolaqlı talvar
function ctUnit(x, y, w) { // müasir damın üstü: kondisioner, su çəni, antena
  ctBox(x - w * .32, y, w * .17, 3.4, '#aab2b5'); ctBox(x + w * .1, y - w * .16, w * .14, 3, '#8f999d'); ctCyl(x + w * .34, y + 1, w * .13, 5, '#c0c7c9'); ctLn(x - w * .05, y + 1, x - w * .05, y - 12, '#59636a', 1.2); ctLn(x - w * .05 - 3, y - 8, x - w * .05 + 3, y - 9, '#59636a', 1);
}
/* ---------- binalar ---------- */
function ctB(k, lv, x, y, C, t) {
  const L = Math.max(1, lv), W = H.w, D = H.d; if (k === 'abi') { const s = .7 + L * .045; ctx2.save(); ctx2.translate(x, y); ctx2.scale(s, s); (CLD[ctLand(CT.p).k] || CLD.fort)(0, 0, t); ctx2.restore(); return; }
  if (k === 'sar') { // saray: bağ, sütunlu eyvan, iki qanad, qüllələr, gecə kimi isti işıq
    const h = 20 + L * 2.2, g = ctx2.createRadialGradient(x, y + 6, 6, x, y + 6, 78); g.addColorStop(0, '#ffce6a66'); g.addColorStop(1, '#ffce6a00'); ctLot(x, y, ctPav()); ctEl(x, y + 6, 78, 42, g); ctSh(x, y, 44); ctBox(x, y + 4, 43, 5, ctHex(D, 1.1)); ctCrs(x, y + 4, 43, 5, 2.5); ctBox(x, y - 1, 40, 3, ctHex(W, 1.05));
    const tw = (a, b) => { const q = h + 9 + L; ctBox(x + a, y + b, 8, q, W); ctCrs(x + a, y + b, 8, q); ctWin(x + a, y + b, 8, q, 3, 1, 1); ctBox(x + a, y + b - q, 9, 2.4, ctHex(W, 1.1)); ctRoof(x + a, y + b - q - 2, 8.4, 13); }; tw(0, -18); tw(-33, 0);
    for (const s of [-1, 1]) { const X = x + s * 17, Y = y - 4 + s * 1.5; ctBox(X, Y, 17, h * .72, ctHex(W, .97)); ctWin(X, Y, 17, h * .72, 2, 1, 3); ctBox(X, Y - h * .72, 18, 2.4, ctHex(W, 1.1)); }
    ctBox(x, y - 3, 27, h, W); ctCrs(x, y - 3, 27, h); ctWin(x, y - 3 - h * .38, 27, h * .6, 1, 1, 5); for (const s of [-1, 1]) { ctArc(x, y - 3, 27, s, 5, h * .42, s < 0 ? '#5a3a22' : '#452b18'); for (let i = 0; i < 6; i++) { const u = i / 5; ctLn(s < 0 ? x - 28 + 28 * u : x + 28 * u, (s < 0 ? y - 2 + 14.6 * u : y + 12.6 - 14.6 * u), s < 0 ? x - 28 + 28 * u : x + 28 * u, (s < 0 ? y - 2 + 14.6 * u : y + 12.6 - 14.6 * u) - h * .5, s < 0 ? '#fffaf0' : '#d9d1c0', 2); } } ctBox(x, y - 3 - h * .5, 28.5, 2, ctHex(W, 1.12)); ctBox(x, y - 3 - h, 29, 3, ctHex(W, 1.1));
    for (let i = 0; i < 6; i++) { ctBox(x - 27 + i * 5, y - 5.4 - h + i * 2.6, 1.3, 3, ctHex(W, 1.12)); ctBox(x + 27 - i * 5, y - 5.4 - h + i * 2.6, 1.3, 3, ctHex(W, 1.04)); }
    if (H.mod) { ctTower(x, y - 6 - h, 15, 14 + L * 5, W); ctFlag(x, y - 24 - h - L * 5, 24, '#d8392b', t, 1); } else { ctBox(x, y - 6 - h, 17, 8 + L, W); ctWin(x, y - 6 - h, 17, 8 + L, 1, 1, 4); ctRoof(x, y - 14 - h - L, 18, 20); ctFlag(x + (H.k === 'gable' ? 6 : 0), y - 36 - h - L, 20, '#d8392b', t, 1); }
    tw(33, 0); tw(0, 17); ctHdg(x - 36, y + 7, x - 11, y + 20, 6); ctHdg(x + 36, y + 7, x + 11, y + 20, 6); if (L > 3) { ctLmp(x - 22, y + 17); ctLmp(x + 22, y + 17); } if (!H.new) for (const s of [-1, 1]) ctFire(x + s * 15, y + 25, .4, t); return;
  }
  if (k === 'ev') { // səviyyə artdıqca məhəllə böyüyür
    const c = [W, ctHex(W, .9), ctHex(W, 1.06), ctHex(D, 1.25)], h = 13 + L * 1.1, big = H.new && L >= 5; ctLot(x, y, ctGrs(), 0); ctPoly([[x - 27, y + 11], [x - 20, y + 14.5], [x + 24, y - 8], [x + 17, y - 11.5]], ctPav()); ctHdg(x - 40, y - 1, x - 5, y - 19, 8);
    if (L >= 4) big ? ctTower(x + 1, y - 12, 11, 24 + L * 4, H.mod ? W : '#c8d2d6') : ctHouse(x + 1, y - 13, 13, h, { w: c[1], c: 1, t }); if (L >= 2) ctHouse(x - 22, y - 1, 13, h, { w: c[2], c: 1, t }); if (L >= 6) big ? ctTower(x + 23, y - 1, 10, 20 + L * 3, H.mod ? W : '#d8cdb9') : ctHouse(x + 23, y - 1, 13, h, { w: c[3], c: 1, t }); ctHouse(x + (L < 2 ? 0 : 2), y + (L < 2 ? 0 : 9), L < 2 ? 21 : 15, h + (L < 2 ? 4 : 1), { w: c[0], c: 1, bal: 1, sm: 1, t });
    if (L < 4) ctTree(x + 27, y - 4, .75); if (L < 2) ctTree(x - 29, y - 3, .6); if (H.new) ctCar(x + 25, y + 11, ['#b8452f', '#3f66a8', '#e9e4d8'][L % 3], .85); else { ctCyl(x + 25, y + 10, 4.6, 5, '#a39d90'); ctEl(x + 25, y + 5, 3.2, 1.6, '#2b4c5c'); ctLn(x + 20.6, y + 6, x + 20.6, y - 5, '#6b4a28', 1.4); ctLn(x + 29.4, y + 6, x + 29.4, y - 5, '#6b4a28', 1.4); ctPoly([[x + 18, y - 4], [x + 25, y - 10], [x + 32, y - 4]], '#8d5a34'); } ctHdg(x - 38, y + 4, x - 25, y + 11, 3); return;
  }
  if (k === 'baz') { // bazar: tağlı pasaj, zolaqlı talvarlar və piştaxtalar
    const h = 17 + L * (H.new ? 2.4 : 1.1), S = ['#d8392b', '#e7b43a', '#3f8fb0', '#5c9a55']; ctLot(x, y, ctPav()); const X = x + 3, Y = y - 6; ctHouse(X, Y, 26, h, { lit: 1, m: 4, box: 1, nd: 1, up: 1 }); for (const s of [-1, 1]) { ctArc(X, Y, 26, s, 4, 11, s < 0 ? '#4a3020' : '#38230f'); ctAwn(X, Y, 26, s, .04, .96, 14, s < 0 ? S[0] : ctHex(S[0], .85)); } if (H.new && L >= 4) { ctFc(X, Y, 26, 1, .2, .8, h - 7, h - 1.5, '#1f5f7d'); ctFc(X, Y, 26, 1, .26, .74, h - 5.2, h - 3.4, '#ffe48a'); }
    const n = Math.min(5, 2 + Math.floor(L / 3)); for (let i = 0; i < n; i++) { const a = x - 31 + i * 13, b = y + 6 + (i < 3 ? i * 6 : (4 - i) * 6 + 1); ctEl(a + 1, b + 4, 9, 4, '#0002'); ctBox(a, b, 6.4, 5, '#a9783f'); for (const [u, v, q] of [[-3, -5, '#e0592f'], [0, -3.6, '#e9c13d'], [3, -5, '#7fae4a'], [0, -6.4, '#c9473a']]) ctEl(a + u, b + v, 1.8, 1.5, q); for (const s of [-6.4, 6.4]) ctLn(a + s, b, a + s, b - 14, '#6b4a28', 1.4); const q = S[i % 4]; for (let j = 0; j < 4; j++) { const u = j / 4, U = (j + 1) / 4, z = j % 2 ? '#fff3d8' : q; ctPoly([[a - 9 + 9 * u, b - 12 + 5 * u], [a - 9 + 9 * U, b - 12 + 5 * U], [a, b - 19]], z); ctPoly([[a + 9 * u, b - 7 - 5 * u], [a + 9 * U, b - 7 - 5 * U], [a, b - 19]], ctHex(z, .8)); } }
    ctCrt(x + 34, y + 3); ctCrt(x + 30, y + 7, 3); ctMan(x - 14, y + 17, '#7a3b2e'); if (L > 2) ctMan(x + 12, y + 18, '#2e4f7a'); return;
  }
  if (k === 'kis') { // kazarma: meydança, qüllə, hədəflər, əsgər sırası
    const h = 14 + L * 1.6, w = H.new ? '#8e9677' : W, U = H.new ? '#4f5b3c' : '#a8372a', K = H.new ? '#3c472d' : '#8e8e8e'; ctLot(x, y, H.snow ? '#cfd6d8' : '#c0a878', 0); ctSh(x + 6, y - 6, 28); ctHouse(x + 9, y - 7, 25, h, { m: 5, w, box: 1 }); if (H.new) for (const s of [-1, 1]) ctFc(x + 9, y - 7, 25, s, 0, 1, h * .5 - 1, h * .5 + 1.4, '#59633f');
    const q = h + 16, X = x - 28, Y = y + 1; if (H.new) { for (const [a, b] of [[-6, 0], [0, 3], [6, 0], [0, -3]]) ctLn(X + a, Y + b, X + a * .7, Y + b - q, '#6b5a3e', 1.8); for (let i = 1; i < 4; i++) ctLn(X - 6, Y - q * i / 4, X + 6, Y - q * (i - .5) / 4, '#6b5a3e', 1); ctBox(X, Y - q, 7.5, 7, '#7d8568'); ctWin(X, Y - q, 7.5, 7, 1, 1, 1); ctPyr(X, Y - q - 7, 8.5, 6, '#4f5b3c'); } else { ctBox(X, Y, 7, q, D); ctCrs(X, Y, 7, q); ctWin(X, Y, 7, q, 2, 1, 1); ctBox(X, Y - q, 8.4, 3, ctHex(D, 1.15)); ctRoof(X, Y - q - 3, 8, 11); } ctFlag(X, Y - q - (H.new ? 11 : 13), 18, '#d8392b', t, 1);
    ctBox(x + 33, y + 4, 1, 9, '#7a5a36'); ctEl(x + 33, y - 7, 4.4, 5, '#f3ead2'); ctEl(x + 33, y - 7, 2.8, 3.2, '#d8392b'); ctEl(x + 33, y - 7, 1.2, 1.4, '#f3ead2'); if (L >= 5) H.new ? ctTrk(x + 20, y + 11, '#66724a') : ctCrt(x + 24, y + 10, 4); for (let i = 0; i < Math.min(6, 2 + Math.floor(L / 2)); i++) { const a = x - 18 + i * 6, b = y + 9 + i * 2.6; ctMan(a, b, U, K); ctLn(a + 2.6, b + 2, a + 2.6, b - 11, '#4a3a26', 1.1); } return;
  }
  if (k === 'anb') { // anbar: iri qapılar, qutular, kran və ya top
    const h = 14 + L * 1.3; ctLot(x, y, ctPav()); for (const s of [-1, 1]) { const X = x + s * 14, Y = y - 5 + s * 5; ctHouse(X, Y, 16, h, { w: ctHex(D, 1.15), k: H.new ? 'flat' : 'gable', box: 1, nd: 1, nw: 1 }); ctFc(X, Y, 16, -1, .22, .8, 0, h * .66, '#4b3a28'); ctFc(X, Y, 16, -1, .5, .52, 0, h * .66, '#2b2016'); for (const v of [.2, .42]) ctFc(X, Y, 16, -1, .22, .8, h * v, h * v + 1, '#2b201690'); ctFc(X, Y, 16, 1, .2, .8, h * .55, h * .78, H.lit ? '#ffd277' : '#33434d'); if (H.new) { for (const v of [.15, .3]) ctFc(X, Y, 16, 1, .05, .95, h * v, h * v + 1, '#00000022'); } }
    const n = 3 + Math.floor(L / 2); for (let i = 0; i < n; i++) ctCrt(x - 26 + (i % 4) * 7, y + 8 + (i % 4) * 3.6 - (i > 3 ? 5.4 : 0), 3.6, ['#a9783f', '#96683a', '#b98a4b'][i % 3]); if (H.new) { ctTrk(x + 21, y + 13, '#5f6b48'); if (L >= 4) { const X = x + 37, Y = y - 1; ctLn(X, Y, X, Y - 46, '#d8a02e', 2.6); ctLn(X, Y - 44, X - 32, Y - 38, '#d8a02e', 2.2); ctLn(X, Y - 50, X - 30, Y - 39, '#8a6a1e', 1); ctLn(X - 25, Y - 39, X - 25, Y - 24, '#39352d', 1); ctCrt(X - 25, Y - 20, 3); } } else { ctEl(x + 24, y + 15, 5, 5, '#5b3f22'); ctEl(x + 24, y + 15, 3, 3, '#8a6236'); ctLn(x + 26, y + 11, x + 12, y + 9, '#2f2f2f', 4.6); ctLn(x + 14, y + 9.2, x + 12, y + 9, '#555', 5.4); for (const [a, b] of [[31, 10], [34, 10], [32.5, 8]]) ctEl(x + a, y + b, 1.8, 1.8, '#2b2b2b'); } return;
  }
  if (k === 'xes') { // xəstəxana: qanad, girişin üstü örtülü, təcili yardım
    const h = 19 + L * 2, w = '#f3f0e8', K = H.new ? 'flat' : H.k; ctLot(x, y, ctGrs(), 0); ctPoly([[x - 33, y + 8], [x - 13, y + 18], [x + 1, y + 11], [x - 19, y + 1]], ctPav()); if (L >= 4) { ctHouse(x + 20, y - 1, 15, h * .7, { w: ctHex(w, .96), m: 3, k: K, box: 1, nd: 1 }); } ctHouse(x - 4, y - 5, 24, h, { w, m: 4, k: K, box: 1 }); for (const s of [-1, 1]) ctFc(x - 4, y - 5, 24, s, 0, 1, h - 3.4, h - 1, s < 0 ? '#c9473a' : '#a13529');
    ctBox(x - 19, y + 9, 7, .6, '#8d9aa2'); for (const [a, b] of [[-26, 9], [-19, 12.6], [-12, 9]]) ctLn(x + a, y + b, x + a, y + b - 11, '#8d9aa2', 1.4); ctBox(x - 19, y - 2, 8, 2.2, '#c9473a'); const Y = y - 5 - h - (H.new ? 13 : 33); if (H.new) ctUnit(x + 2, y - 8 - h, 24); ctBox(x - 4, Y + 12, 8, 2, '#ffffff'); ctx2.fillStyle = '#d8392b'; ctx2.fillRect(x - 6.6, Y - 6, 5.2, 16); ctx2.fillRect(x - 12, Y - .8, 16, 5.4);
    if (H.new) ctTrk(x + 14, y + 14, '#f4f1ea', '#d8392b'); if (L >= 7 && H.new) { ctEl(x + 20, y - 3 - h * .7, 9, 4.6, '#59636a'); ctLn(x + 17, y - 4 - h * .7, x + 23, y - 3 - h * .7, '#fff', 1.6); } ctTree(x - 34, y - 1, .65); ctTree(x + 37, y + 3, .6); ctHdg(x + 24, y + 13, x + 36, y + 7, 3); return;
  }
  if (k === 'div') { // müdafiə qülləsi: iki pilləli özül, dişli taxça, projektor
    const h = 36 + L * 2.6, c = H.mod ? '#8d9aa2' : ctHex(D, 1.18), T1 = [[0, -11], [-19, -1], [-10, -6], [10, -6], [19, -1], [-10, 5], [10, 5], [0, 10]]; ctLot(x, y, ctPav()); ctSh(x, y, 26); ctBox(x, y + 2, 29, 9, ctHex(c, .82)); ctCrs(x, y + 2, 29, 9, 4); for (const [a, b] of [[-29, 0], [-14.5, 7.6], [0, 15], [14.5, 7.6], [29, 0]]) ctBox(x + a, y - 7 + b, 2.6, 4, ctHex(c, .95)); ctBox(x, y - 5, 19, h, c); ctCrs(x, y - 5, 19, h, 7); ctx2.strokeStyle = '#00000014'; ctx2.beginPath(); for (let v = 0; v < h / 7 - 1; v++) for (let j = 0; j < 3; j++) { const u = (j + (v % 2 ? .75 : .25)) / 3; ctx2.moveTo(x - 19 + 19 * u, y - 5 + 9.9 * u - v * 7); ctx2.lineTo(x - 19 + 19 * u, y - 12 + 9.9 * u - v * 7); ctx2.moveTo(x + 19 * u, y + 4.9 - 9.9 * u - v * 7); ctx2.lineTo(x + 19 * u, y - 2.1 - 9.9 * u - v * 7); } ctx2.stroke();
    ctDoor(x, y - 5, 24, '#3d2a1b'); for (const s of [-1, 1]) for (const v of [.42, .68]) { ctFc(x, y - 5, 19, s, .44, .56, h * v, h * v + 8, '#1f1a16'); ctFc(x, y - 5, 19, s, .38, .62, h * v - 1.4, h * v, '#ffffff40'); } for (const s of [-1, 1]) ctFc(x, y - 5, 19, s, .36, .64, h * .2, h * .32, s < 0 ? '#d8392b' : '#a52b20'); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) ctFc(x, y - 5, 21, s, (i + .2) / 5, (i + .6) / 5, h - 4, h, ctHex(c, .7)); ctBox(x, y - 5 - h, 23, 6, ctHex(c, 1.1)); for (const [a, b] of T1) ctBox(x + a, y - 11 - h + b, 3.4, 6, ctHex(c, 1.1));
    if (H.new) { ctBox(x, y - 11 - h, 9, 5, '#59633f'); for (const s of [-1, 0, 1]) { ctLn(x + s * 5, y - h - 15, x + s * 5 + 10, y - h - 33, '#eef1ea', 3.4); ctEl(x + s * 5 + 10, y - h - 33, 2, 2.2, '#d8392b'); } ctLn(x - 14, y - h - 12, x - 14, y - h - 24, '#59636a', 1.6); const r = still ? 5 : Math.cos(t / 500) * 6; ctLn(x - 14 - r, y - h - 24, x - 14 + r, y - h - 25, '#c0c7c9', 3); } else ctFire(x, y - 13 - h, .9, t); for (const [a, b] of [[-33, 6], [-27, 9.4], [-30, 4]]) ctEl(x + a, y + b, 4.4, 2.8, '#b39c6c'); ctMan(x + 26, y + 9, H.new ? '#4f5b3c' : '#a8372a', '#6d6d6d'); return;
  }
  if (k === 'mek') { // akademiya: pillələr, sütunlar, alınlıq, yan qanadlar
    const h = 20 + L * 1.4, w = ctHex(W, 1.08); ctLot(x, y, ctGrs(), 0); ctSh(x, y, 34); for (let i = 0; i < 3; i++) ctBox(x, y + 4 - i * 2.4, 37 - i * 2.4, 2.4, ctHex(w, .84 + i * .06)); if (L >= 5) for (const s of [-1, 1]) { const X = x + s * 23, Y = y - 4 - 1; ctBox(X, Y, 12, h * .7, ctHex(w, .95)); ctWin(X, Y, 12, h * .7, 2, 1, 2); ctBox(X, Y - h * .7, 13, 2.4, '#fffaf0'); } ctBox(x, y - 3, 26, h, w); ctCrs(x, y - 3, 26, h); ctWin(x, y - 3, 26, h, 2, 1, 5); ctDoor(x, y - 3, 30, '#6d3b22');
    for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const u = (i + (s < 0 ? 0 : .5)) / 5.5, X = s < 0 ? x - 31 + 31 * u : x + 31 * u, Y = s < 0 ? y - 3 + 16.2 * u : y + 13.2 - 16.2 * u; ctCyl(X, Y, 1.9, h, s < 0 ? '#fffaf0' : '#e4ddcc'); ctBox(X, Y + .6, 2.6, 1.4, '#efe7d6'); } ctBox(x, y - 3 - h, 32, 4.4, '#fffaf0'); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) ctFc(x, y - 3 - h, 32, s, (i + .2) / 8, (i + .55) / 8, 1.2, 3.2, '#c9b98f'); ctRoof(x, y - 7.4 - h, H.k === 'gable' ? 27 : 20, 17, H.k === 'flat' ? 'dome' : H.k, w); ctFlag(x - 34, y + 3, 32, '#d8392b', t, 1); ctBox(x + 32, y + 6, 4, 6, '#b9af9a'); ctEl(x + 32, y - 4, 2.4, 4, '#9a7a3f'); ctEl(x + 32, y - 9.6, 2, 2.2, '#9a7a3f'); ctHdg(x - 26, y + 14, x - 12, y + 21, 3); ctHdg(x + 26, y + 14, x + 12, y + 21, 3); return;
  }
  if (k === 'mey') { ctLot(x, y, '#cdbf9c'); ctPoly([[x - 33, y], [x, y + 17], [x + 33, y], [x, y - 17]], ctGrs()); ctPoly([[x - 21, y], [x, y + 11], [x + 21, y], [x, y - 11]], '#d8caa6'); ctHdg(x - 29, y + 3, x - 6, y + 14.6, 5); ctHdg(x + 29, y + 3, x + 6, y + 14.6, 5); ctD('fev', x, y, C, t); for (const s of [-1, 1]) { ctBox(x + s * 25, y + 8, 4, 2, '#8a5f36'); ctBox(x + s * 25 + 2, y + 5, 1, 4, '#8a5f36'); } for (let i = 0; i < Math.min(6, 2 + Math.floor(L / 2)); i++) ctTree(x + [-32, 32, -1, 1, -18, 18][i], y + [0, 0, -15, 19, -9, 9][i], .7 + L * .03); if (L > 2) { ctMan(x - 13, y + 11, '#7a3b2e'); ctMan(x + 10, y + 12, '#3f66a8'); } if (L > 4) ctD('fen', x, y + 8, C, t); }
}
function ctD(k, x, y, C, t) { // bəzək
  const w = H.snow;
  if (k === 'yol') { ctPoly([[x - TW, y], [x, y + TH], [x + TW, y], [x, y - TH]], w ? '#9a8f84' : '#bda981'); const c = w ? '#aba096' : '#cbb891'; for (const [a, b] of [[-20, 0], [0, -10], [20, 0], [0, 10], [-2, 0], [-10, 6], [12, -5]]) ctEl(x + a, y + b, 6.5, 3, c); }
  if (k === 'agac') for (const [a, b, s] of [[-4, -12, 1.05], [-23, -1, 1.15], [20, -2, 1], [-3, 7, 1.3], [13, 12, .9]]) ctTree(x + a, y + b, s);
  if (k === 'gul') { ctPoly([[x - 34, y], [x, y + 18], [x + 34, y], [x, y - 18]], '#8a6d4a'); ctPoly([[x - 31, y], [x, y + 16], [x + 31, y], [x, y - 16]], '#5f8745'); const c = ['#e05a4b', '#f2c14e', '#e88bb0', '#f6efdd']; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 3 + i * .9; ctEl(x + Math.cos(a) * r, y + Math.sin(a) * r * .5, 2.6, 2.3, c[i % 4]); } }
  if (k === 'fev') { ctCyl(x, y + 2, 17, 4, '#e2d9c3'); ctEl(x, y - 2, 14, 7, '#5fa6bd'); ctCyl(x, y - 2, 3, 9, '#efe7d3'); ctx2.strokeStyle = '#d8f1f8'; ctx2.lineWidth = 1.6; for (let i = 0; i < 7; i++) { const a = (i - 3) * 4, h = 20 + (still ? 0 : Math.sin(t / 180 + i) * 2); ctx2.beginPath(); ctx2.moveTo(x, y - 10); ctx2.quadraticCurveTo(x + a * .7, y - h * 1.3, x + a, y - 2 + (3 - Math.abs(i - 3)) * 1.3); ctx2.stroke(); } }
  if (k === 'hey') { ctSh(x, y, 13); ctBox(x, y + 2, 17, 4, '#b9af9a'); ctBox(x, y - 2, 11, 14, '#d5ccb8'); const c = '#9a7a3f'; ctEl(x, y - 24, 4.4, 8, c); ctEl(x, y - 35, 3.6, 4, c); ctLn(x + 3, y - 28, x + 11, y - 40, c, 2.6); ctLn(x - 3, y - 27, x - 7, y - 18, c, 2.4); }
  if (k === 'fen') for (const s of [-1, 1]) { const g = ctx2.createRadialGradient(x + s * 18, y - 24, 1, x + s * 18, y - 24, 16); g.addColorStop(0, '#ffe08a90'); g.addColorStop(1, '#ffe08a00'); ctEl(x + s * 18, y - 24, 16, 16, g); ctLn(x + s * 18, y + 2, x + s * 18, y - 22, '#39352d', 2); ctEl(x + s * 18, y - 24, 3.6, 4.4, '#fff0b8'); }
  if (k === 'gol') { ctEl(x, y, 34, 17, w ? '#c3d3da' : '#b7a274'); ctEl(x, y, 30, 14.5, w ? '#a9cfdd' : '#3f8aa3'); ctEl(x - 6, y - 3, 16, 6, w ? '#cfe6ee' : '#6fb4c8'); if (!w) for (const [a, b] of [[12, 4], [17, 0], [8, 7]]) { ctEl(x + a, y + b, 3.6, 1.9, '#4f8a45'); ctEl(x + a + .6, y + b - 1.4, 1.3, 1.2, '#f2b8cf'); } for (const [a, b] of [[-29, 3], [-25, 7], [27, -5]]) for (const q of [-2, 0, 2]) ctLn(x + a + q, y + b, x + a + q * 1.6, y + b - 11, '#5b8340', 1.4); const u = still ? 0 : Math.sin(t / 1500) * 7; ctEl(x - 6 + u, y + 3, 4, 2, '#f7f5ee'); ctEl(x - 2.6 + u, y - 1, 1.5, 1.6, '#f7f5ee'); ctEl(x - 1 + u, y - .8, 1, .6, '#e59a2e'); }
  if (k === 'ska') { ctEl(x, y, 30, 14, H.snow ? '#d5dde0' : '#cbb68a'); for (const s of [-1, 1]) { const X = x + s * 13, Y = y + 3 + s * 2; for (const q of [-7, 7]) ctLn(X + q, Y + q * .5 + 1, X + q, Y + q * .5 - 4, '#3a3a3a', 1.6); ctPoly([[X - 9, Y - 8], [X + 9, Y + 1], [X + 5, Y + 3], [X - 13, Y - 6]], '#a06f3f'); ctPoly([[X - 9, Y - 9], [X + 9, Y], [X + 9, Y - 6], [X - 9, Y - 15]], '#8a5c32'); } ctLmp(x, y - 4); ctTree(x, y - 11, .75); }
  if (k === 'kos') { ctCyl(x, y + 3, 25, 4, '#d8ccb0'); for (const [a, b] of [[-17, -4], [0, -9], [17, -4]]) ctLn(x + a, y + b, x + a, y + b - 26, '#efe6d2', 2.4); ctEl(x, y - 3, 9, 4, '#b98a4b'); for (const [a, b] of [[-17, 4], [0, 9], [17, 4]]) ctLn(x + a, y + b, x + a, y + b - 28, '#fffaf0', 2.8); ctCyl(x, y - 25, 24, 3, '#efe6d2'); H.k === 'dome' || H.k === 'yurt' ? ctDome(x, y - 28, 19, H.r) : ctCone(x, y - 27, 26, 21, H.r); }
  if (k === 'saa') { ctSh(x, y, 13); ctBox(x, y + 3, 17, 5, ctHex(H.d, 1.1)); ctBox(x, y - 2, 10, 50, H.w); ctCrs(x, y - 2, 10, 50); ctWin(x, y - 2, 10, 30, 2, 1, 1); ctDoor(x, y - 2, 13, '#4b3322'); ctBox(x, y - 52, 12, 2, ctHex(H.w, 1.1)); for (const s of [-1, 1]) { ctx2.save(); ctx2.transform(1, s < 0 ? .52 : -.52, 0, 1, x + s * 5, y - 41); ctEl(0, 0, 4, 4.4, '#fdf7e2'); ctLn(0, 0, 0, -3, '#222', 1); ctLn(0, 0, 2, 1, '#222', 1); ctx2.restore(); } ctPyr(x, y - 54, 11, 18, H.r); ctLn(x, y - 71, x, y - 79, '#e6b93f', 1.6); }
  if (k === 'bos') { ctPoly([[x - 38, y], [x, y + 20], [x + 38, y], [x, y - 20]], w ? '#cfd3cf' : '#7a5a38'); for (let i = 0; i < 5; i++) { const a = x - 28 + i * 8, b = y + 2 + i * 4.2; for (let j = 0; j < 5; j++) { const X = a + j * 7.4, Y = b - j * 3.9; ctEl(X, Y - 1.5, 3, 2.4, w ? '#a9c0b0' : ['#5f9a3f', '#7fae4a'][i % 2]); if ((i + j) % 2) ctEl(X, Y - 2.6, 1.2, 1.1, ['#e0592f', '#e9c13d', '#c9473a'][i % 3]); } } ctLn(x + 24, y + 2, x + 24, y - 18, '#6b4a28', 2); ctLn(x + 17, y - 11, x + 31, y - 11, '#6b4a28', 2); ctEl(x + 24, y - 20, 3, 3.2, '#e8c98a'); ctPoly([[x + 18, y - 22], [x + 24, y - 28], [x + 30, y - 22]], '#c9992e'); }
  if (k === 'tag') { const c = '#e3d6ba'; ctSh(x, y, 26); for (const [a, b] of [[14, -7], [-14, 7]]) { ctBox(x + a, y + b, 9, 40, c); ctCrs(x + a, y + b, 9, 40); ctFc(x + a, y + b, 9, -1, .25, .75, 12, 30, '#b89a62'); } ctPoly([[x - 23, y - 33], [x - 14, y - 28.4], [x + 14, y - 42.4], [x + 5, y - 47]], ctHex(c, .9)); ctPoly([[x - 14, y - 28.4], [x + 23, y - 47], [x + 23, y - 61], [x - 14, y - 42.4]], ctHex(c, .74)); ctPoly([[x - 23, y - 33], [x - 14, y - 28.4], [x - 14, y - 42.4], [x - 23, y - 47]], ctHex(c, .92)); ctPoly([[x - 23, y - 47], [x - 14, y - 42.4], [x + 23, y - 61], [x + 14, y - 65.6]], ctHex(c, 1.06)); ctLn(x - 11, y - 38, x + 20, y - 53.5, '#b89a62', 2.4); for (const q of [-5, 0, 5]) ctEl(x + q, y - 57 - q * .5, 2.6, 4.6, '#9a7a3f'); }
  if (k === 'bay') { ctBox(x, y + 2, 12, 4, '#cfc6b2'); ctFlag(x, y - 2, 54, '#d8392b', t, 1); }
}
/* şəhərin ətrafı: meşə, dağlar, dəniz və qayıqlar */
function ctEnv(R, Q, t) {
  if (H.hill) for (const [a, h] of [[-.75, 90], [-.45, 130], [-.12, 104], [.2, 146], [.5, 112], [.8, 84]]) { const x = a * R, y = -Q * (1 - Math.abs(a)) - 40, w = 92; ctPoly([[x - w, y + 26], [x, y - h], [x + 10, y + 40]], ctHex(H.g[1], .8)); ctPoly([[x + w, y + 26], [x, y - h], [x + 10, y + 40]], ctHex(H.g[1], .62)); if (h > 100) { ctPoly([[x - w * .24, y - h * .7], [x, y - h], [x + 4, y - h * .62]], '#f2f6f8'); ctPoly([[x + w * .24, y - h * .7], [x, y - h], [x + 4, y - h * .62]], '#cdd9e0'); } }
  const S = H.sea; if (S) { const o = 58; ctPoly([[-R * 2.4, -Q * .2], [-R - o - 40, 24], [-o * .2, Q + 54], [R * .75, Q * 2.4], [-R * 2.4, Q * 2.4]], '#e0cb98'); ctPoly([[-R * 2.4, -Q * .02], [-R - o - 46, 46], [-o * .3, Q + 80], [R * .62, Q * 2.4], [-R * 2.4, Q * 2.4]], '#2f7f97'); ctPoly([[-R * 2.4, Q * .3], [-R * .95, Q * .55], [-R * .2, Q * 1.65], [0, Q * 2.4], [-R * 2.4, Q * 2.4]], '#276c84'); for (let i = 0; i < 26; i++) { const x = -R * 1.25 + (i * 97 % 520), y = Q * .45 + (i * 61 % 420) + (still ? 0 : Math.sin(t / 700 + i) * 3); if (y > Q + 100 + x * .55 - 6 || x < -R * .5 && y > Q + 104 + x * .52) ctLn(x - 7, y, x + 7, y, '#9fd3de90', 1.8); } for (const [a, b, c] of [[-.62, .78, 0], [-.36, 1.16, 1]]) { const x = a * R + (still ? 0 : Math.sin(t / 1800 + c * 2) * 8), y = b * Q + 34; ctPoly([[x - 17, y - 3], [x + 17, y - 3], [x + 11, y + 5], [x - 11, y + 5]], '#6b4527'); ctLn(x, y - 3, x, y - 32, '#4b3322', 2); ctPoly([[x + 2, y - 31], [x + 17, y - 8], [x + 2, y - 8]], '#f3ead2'); ctPoly([[x - 2, y - 27], [x - 12, y - 8], [x - 2, y - 8]], '#dccfae'); } }
  for (let i = 0; i < 74; i++) { const a = (i * 137.5) % 360 * Math.PI / 180, k = 1.2 + (i * 29 % 60) / 100, x = Math.cos(a) * R * k * .98, y = Math.sin(a) * Q * k * 1.02; if (Math.abs(x) / R + Math.abs(y) / Q < 1.17 || (S && x < R * .35 && y > -Q * .35 + (x + R) * .2)) continue; ENV.push([x, y, .95 + (i % 5) * .13]); } ENV.sort((p, q) => p[1] - q[1]); for (const [x, y, s] of ENV) if (y < 0) ctTree(x, y, s);
}
let ENV = [];
const ctFit = () => { CTV.k = clamp(CTV.k, .4, 2.8); const mx = 9 * TW * CTV.k * .5, my = 9 * TH * CTV.k * .6; CTV.x = clamp(CTV.x, -mx, mx); CTV.y = clamp(CTV.y, -my, my); };
function ctSize() { const r = $('ctst').getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width) return; if (ctw !== r.width || cth !== r.height) { ctw = r.width; cth = r.height; ctc.width = ctw * d; ctc.height = cth * d; } ctx2.setTransform(d, 0, 0, d, 0, 0); }
function ctLv(x, y, n) { ctEl(x, y, 11, 11, '#1c1a16'); ctEl(x, y, 9.4, 9.4, '#f3e6c2'); ctx2.fillStyle = '#1c1a16'; ctx2.font = '700 13px "Fira Sans Extra Condensed","Arial Narrow",sans-serif'; ctx2.textAlign = 'center'; ctx2.textBaseline = 'middle'; ctx2.fillText(n, x, y + 1); }
function ctLoop(t) {
  if (!CT) return; requestAnimationFrame(ctLoop); if (!S || !E.city(CT.p)) return act.ctx(); if (t - ctAt < (still ? 200 : 45)) return; ctAt = t; if ($('fight').hidden === false) return;
  const wk = S.week + '_' + S.m.ord.length + '_' + !!spd; if (ctWk !== wk) { ctWk = wk; if (!/INPUT/.test(document.activeElement?.tagName) && !busy) ctR(); }
  ctSize(); const C = E.city(CT.p), N = E.CN; H = ctTheme(C, CT.p); const G = ['', ...H.g]; if (C.em !== ctImgS) { ctImgS = C.em; ctImg = null; if (/^data:image\/(png|jpeg|webp);base64,/.test(C.em)) { ctImg = new Image(); ctImg.src = C.em; } }
  ctx2.fillStyle = ctHex(G[1], H.snow ? .9 : .84); ctx2.fillRect(0, 0, ctw, cth); ctx2.save(); ctx2.translate(ctw / 2 + CTV.x, cth / 2 + 14 + CTV.y); ctx2.scale(CTV.k, CTV.k);
  const R = N * TW, Q = N * TH, dv = Object.values(C.c).find(x => x[0] === 'div')?.[1] || 0, wall = f => { if (!dv) return; const h = 11 + dv * 1.6, c = ctHex(H.d, 1.15), e = 12; for (const s of [-1, 1]) { const q = f ? [[s * (R + e), 0], [0, Q + 6]] : [[s * (R + e), 0], [0, -Q - 6]], v = ctHex(c, f ? (s < 0 ? .95 : .72) : .62); ctPoly([...q, [q[1][0], q[1][1] - h], [q[0][0], q[0][1] - h]], v); for (let i = 0; i < 22; i++) { const u = (i + .3) / 22, x = q[0][0] * (1 - u), y = q[1][1] * u; ctPoly([[x - 4, y - h + 3], [x + 4, y - h + 3], [x + 4, y - h - 6], [x - 4, y - h - 6]], v); } if (f) { const x = s * (R + e) / 2, y = (Q + 6) / 2; ctCyl(x, y + 4, 12, h + 8, c); ctCone(x, y - h - 4, 14, 16, H.r); } } for (const [x, y] of f ? [[0, Q + 6], [-R - e, 0], [R + e, 0]] : [[0, -Q - 6]]) { ctCyl(x, y + 3, 15, h + 14, c); ctCone(x, y - h - 11, 18, 21, H.r); } };
  ENV = []; ctEnv(R, Q, t);
  ctPoly([[-R, 0], [0, Q], [0, Q + 12], [-R, 12]], ctHex(G[1], .55)); ctPoly([[R, 0], [0, Q], [0, Q + 12], [R, 12]], ctHex(G[1], .45)); wall(0);
  for (let i = 0; i < N * N; i++) { const [x, y] = ctXY(i); ctPoly([[x - TW, y], [x, y + TH], [x + TW, y], [x, y - TH]], G[1 + (i % 2)]); if (C.d[i] === 'yol') ctD('yol', x, y, C, t); else if (!C.c[i]) for (let j = 0; j < 5; j++) { const h = (i * 73 + j * 191) % 997, a = x + (h % 53 - 26), b = y + ((h * 7) % 23 - 11) * (1 - Math.abs(a - x) / 46); if (H.snow) ctEl(a, b, 4, 1.6, '#ffffff90'); else if (j === 4 && h % 3 === 0) { ctEl(a, b, 2.6, 1.7, '#8f8a7c'); ctEl(a - .6, b - .6, 1.5, .9, '#b5b0a0'); } else { ctLn(a, b, a - 1.6, b - 3.4, ctHex(G[1], .74), 1); ctLn(a, b, a + 1.4, b - 3.8, ctHex(G[1], 1.16), 1); } } }
  const hi = (i, c) => { const [x, y] = ctXY(i); ctx2.strokeStyle = c; ctx2.lineWidth = 3; ctx2.beginPath(); ctx2.moveTo(x - TW + 3, y); ctx2.lineTo(x, y + TH - 2); ctx2.lineTo(x + TW - 3, y); ctx2.lineTo(x, y - TH + 2); ctx2.closePath(); ctx2.stroke(); };
  if (CT.mode) for (let i = 0; i < N * N; i++) if (!C.c[i] && !C.d[i]) { const [x, y] = ctXY(i); ctx2.fillStyle = '#ffffff30'; ctx2.beginPath(); ctx2.arc(x, y, 5, 0, 7); ctx2.fill(); } if (CT.sel >= 0) hi(CT.sel, '#fff4cf');
  const O = [...Array(N * N).keys()].sort((a, b) => ctXY(a)[1] - ctXY(b)[1]);
  for (const i of O) { const b = C.c[i], [x, y] = ctXY(i); if (b) { const q = C.q.find(q => q.i === i); if (!b[1]) { ctBox(x, y, 34, 4, '#a08a62'); ctBox(x + 6, y - 4, 18, 13, H.w); ctx2.strokeStyle = '#d9b26a'; ctx2.lineWidth = 2; for (const s of [-20, 0, 20]) { ctx2.beginPath(); ctx2.moveTo(x + s, y + 6); ctx2.lineTo(x + s, y - 26); ctx2.stroke(); } ctx2.beginPath(); ctx2.moveTo(x - 20, y - 12); ctx2.lineTo(x + 20, y - 12); ctx2.moveTo(x - 20, y - 24); ctx2.lineTo(x + 20, y - 24); ctx2.stroke(); } else ctB(b[0], b[1], x, y, C, t); } else if (C.d[i] && C.d[i] !== 'yol') ctD(C.d[i], x, y, C, t); }
  if (!still) { const n = Math.min(14, 4 + E.cityLv(CT.p, 'ev')), Y = Object.keys(C.d).filter(i => C.d[i] === 'yol').map(Number); if (Y.length) for (let k = 0; k < n; k++) { const a = Y[(k * 7) % Y.length], [x, y] = ctXY(a), u = Math.sin(t / 2600 + k * 2.1), v = k % 2 ? 1 : -1; ctx2.fillStyle = ['#7a3b2e', '#2e4f7a', '#39352d', '#8a6d3a'][k % 4]; const px = x + u * TW * .42, py = y + u * TH * .42 * v; ctx2.fillRect(px - 1.5, py - 8, 3.4, 7); ctx2.fillStyle = '#e8c39e'; ctx2.beginPath(); ctx2.arc(px, py - 9.6, 2, 0, 7); ctx2.fill(); } }
  wall(1); for (const [x, y, s] of ENV) if (y >= 0) ctTree(x, y, s); if (H.snow && !still) { ctx2.fillStyle = '#ffffffc0'; for (let k = 0; k < 60; k++) { const x = ((k * 97 + t / 40) % (2 * R)) - R, y = ((k * 53 + t / 22 * (1 + k % 3 * .3)) % (2 * Q + 160)) - Q - 120; ctx2.fillRect(x, y, 2.4, 2.4); } }
  ctx2.restore(); // yazılar həmişə oxunaqlı ölçüdə
  for (const i of O) { const b = C.c[i]; if (!b) continue; const [x, y] = ctXY(i), q = C.q.find(q => q.i === i), X = ctw / 2 + CTV.x + x * CTV.k, Y = cth / 2 + 14 + CTV.y + (y + TH * .8) * CTV.k; q ? badge(ctx2, X, Y, `${PL(q.w, 'weeks')}`) : ctLv(X, Y, b[1]); if (q) { ctx2.fillStyle = '#1c1a16'; ctx2.fillRect(X - 24, Y + 12, 48, 6); ctx2.fillStyle = '#8fd18a'; ctx2.fillRect(X - 23, Y + 13, 46 * (1 - q.w / q.t), 4); } }
}
/* ---------- panel ---------- */
const ctInc = (p, k) => E.cityBase(p) * E.CB[k][5] / 52;
const ctGive = (p, k) => { const x = ctInc(p, k); return `${E.CB[k][2]}${x ? `, +${usd(x)} a week` : ''}`; };
function ctUpB(i) { const p = CT.p, C = E.city(p), [k, l] = C.c[i], q = C.q.find(q => q.i === i); if (q) return btn('ctf', `Finish now<br><small>${usd(E.cityFast(p, i))}</small>`, i, 'go', S.m.cash < E.cityFast(p, i)); const no = E.cityNo(p, i), c = E.cityCost(p, k, l); return btn('ctu', l >= 10 ? 'Full' : `Upgrade<br><small>${usd(c)}</small>`, i, '', no || (S.m.cash < c ? 'Not enough money' : '')); }
function ctR() {
  if (!CT) return; const p = CT.p, C = E.city(p); if (!C) return act.ctx(); const i = CT.sel, b = i >= 0 ? C.c[i] : null, el = $('ctp'), y = el.scrollTop, fo = document.activeElement?.id, Cp = E.caps(), dc = E.decCost(p);
  $('cttop').innerHTML = `<div><h2>${esc(C.nm || E.P(p)[0])}</h2><small>${usd(S.m.cash)} · building ${C.q.length}/${E.cityQ(p)}</small></div>${btn('ctt', spd ? '❚❚ Stop' : '▶ Go', '', spd ? 'on' : '')}${btn('ctx', 'Exit', '', 'go')}`;
  $('cttip').textContent = CT.mode === 'move' ? 'Tap the new place for the building' : CT.mode === 'dec' ? (CT.br ? `${E.CD[CT.br]}: tap where you want to put it` : 'Tap the decoration you want to remove') : i < 0 ? 'Tap a building or an empty place' : ''; $('cttip').hidden = !$('cttip').textContent;
  const seg = `<div class="row">${btn('cts', 'Buildings', 'b', 'gr' + (CT.tab === 'b' ? ' on' : ''))}${btn('cts', 'Design', 'd', 'gr' + (CT.tab === 'd' ? ' on' : ''))}</div>`; let h = '';
  if (CT.mode === 'move') h = `<p>Moving ${ctNm(p, b[0])}. Moving is free.</p>${btn('ctm', 'Cancel', -1)}`;
  else if (CT.tab === 'd') h = `<div><h3>Style</h3><div class="chips">${btn('cty', 'As in the capital', 'st 4', C.st === 4 ? 'on' : '')}${CST.map((x, k) => btn('cty', x[0], 'st ' + k, C.st === k ? 'on' : '')).join('')}</div></div><div><h3>Roof colour</h3><div class="chips">${CRN.map((x, k) => btn('cty', `${k ? `<i class="hc" style="background:${CRF[k]}"></i>` : ''}${x}`, 'rf ' + k, C.rf === k ? 'on' : '')).join('')}</div></div><div><h3>Wall colour</h3><div class="chips">${CWN.map((x, k) => btn('cty', `${k ? `<i class="hc" style="background:${CWL[k]}"></i>` : ''}${x}`, 'wl ' + k, (C.wl || 0) === k ? 'on' : '')).join('')}</div></div><div><h3>Place</h3><div class="chips">${btn('cty', 'Its own nature', 'gr 4', C.gr === 4 ? 'on' : '')}${CGR.map((x, k) => btn('cty', x[0], 'gr ' + k, C.gr === k ? 'on' : '')).join('')}</div></div>
    <div><h3>Add decorations: ${usd(dc)} each</h3><div class="chips">${Object.entries(E.CD).map(([k, n]) => btn('ctd', n, k, CT.mode === 'dec' && CT.br === k ? 'on' : '')).join('')}${btn('ctd', 'Delete', '', CT.mode === 'dec' && !CT.br ? 'on' : '')}</div><small>Pick a decoration and tap as many places on the map as you like. Each one raises tourism by 0.5%, up to 20%.</small></div>
    <label class="f" for="ctnm">Name of the city<input id="ctnm" maxlength="24" value="${esc(C.nm)}" placeholder="${esc(E.P(p)[0])}"></label>
    <div><h3>Put your own picture on the flag</h3><div class="row"><label class="ctup" for="ctfl">Choose picture<input type="file" id="ctfl" accept="image/*"></label>${C.em ? btn('cte', 'Remove picture') : ''}</div><small>The picture is shown on the palace and flags. It is kept only in your own game.</small></div>`;
  else if (i >= 0 && b) { const [k, l] = b, q = C.q.find(q => q.i === i), no = E.cityNo(p, i); h = `<div class="item"><div><h3>${ctNm(p, k)}, level ${l} / 10</h3><small>Each level: ${ctGive(p, k)}.${q ? ` Construction ends in ${PL(q.w, 'weeks')}.` : l < 10 ? ` The next level takes ${PL(E.cityW(k, l), 'weeks')}.` : ''}</small></div>${ctUpB(i)}</div>${!q && no ? `<p class="bad">${no}.</p>` : ''}${i === 40 ? '' : `<div class="row">${btn('ctm', 'Move', i, 'gr')}${btn('ctr', CT.del ? 'Yes, demolish' : 'Demolish', i, 'gr')}</div>`}${btn('cta', 'All buildings')}`; }
  else if (i >= 0) h = `<h3>What shall we build here?</h3>${Object.keys(E.CB).filter(k => k !== 'sar').map(k => { const no = E.cityNo(p, i, k), c = E.cityCost(p, k, 0), n = Object.values(C.c).filter(x => x[0] === k).length; return `<div class="item"><div><h3>${ctNm(p, k)}</h3><small>${ctGive(p, k)}. You have ${n} / ${E.CB[k][4]}, ${PL(E.cityW(k, 0), 'weeks')}</small></div>${btn('ctn', usd(c), k, '', no || (S.m.cash < c ? 'Not enough money' : ''))}</div>`; }).join('')}${C.d[i] ? btn('ctd0', 'Remove the decoration here', i) : ''}${btn('cta', 'All buildings')}`;
  else { const sm = E.citySum(); h = `<p>The city brings +${usd(sm.inc)} a week. Tap an empty place to build.</p>${Object.entries(C.c).sort((a, b) => (+b[0] === 40) - (+a[0] === 40) || a[1][0].localeCompare(b[1][0])).map(([j, [k, l]]) => { const q = C.q.find(q => q.i === +j); return `<div class="item"><div><button class="lnk" data-a="ctg" data-v="${j}">${ctNm(p, k)}, level ${l}</button><small>${q ? `ready in ${PL(q.w, 'weeks')}` : E.CB[k][2]}</small></div>${ctUpB(+j)}</div>`; }).join('')}${Cp.length > 1 ? `<h3>Your other capitals</h3><div class="row">${Cp.filter(x => x !== p).map(x => btn('ct', esc(E.P(x)[0]), x)).join('')}</div>` : ''}`; }
  el.innerHTML = seg + h; el.scrollTop = y; if (fo && $(fo) && el.contains($(fo))) $(fo).focus({ preventScroll: true });
}
const ctDid = (e, ok) => { did(e, ok); ctR(); };
function ctTap(i) {
  if (!CT) return; const p = CT.p, C = E.city(p); if (CT.mode === 'move') { const e = E.cityMove(p, CT.sel, i); if (e) return toast(e, 1); CT.mode = ''; CT.sel = i; Snd.play('build'); return ctDid('', 'The building was moved'); }
  if (CT.mode === 'dec') { const e = E.cityDec(p, i, CT.br); if (e) return toast(e, 1); Snd.play('click'); return ctDid(''); }
  CT.sel = CT.sel === i ? -1 : i; CT.del = 0; CT.tab = 'b'; $('ctp').scrollTop = 0; ctR();
}
const ctAtXY = (px, py) => { const x = (px - ctw / 2 - CTV.x) / CTV.k, y = (py - cth / 2 - 14 - CTV.y) / CTV.k, a = x / TW, b = y / TH, c = Math.round((a + b) / 2) + 4, r = Math.round((b - a) / 2) + 4; return c >= 0 && r >= 0 && c < E.CN && r < E.CN ? r * E.CN + c : -1; };
{ const pt = new Map(); let mv = 0, d0 = 0; const xy = e => { const r = ctc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  ctc.addEventListener('pointerdown', e => { ctc.setPointerCapture?.(e.pointerId); pt.set(e.pointerId, xy(e)); if (pt.size === 1) mv = 0; d0 = 0; });
  ctc.addEventListener('pointermove', e => { const o = pt.get(e.pointerId); if (!o) return; const n = xy(e); pt.set(e.pointerId, n); mv += Math.hypot(n[0] - o[0], n[1] - o[1]); if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) CTV.k *= d / d0; d0 = d; mv = 99; } else if (mv > 7) { CTV.x += n[0] - o[0]; CTV.y += n[1] - o[1]; } ctFit(); });
  const up = e => { const o = pt.get(e.pointerId); pt.delete(e.pointerId); d0 = 0; if (o && e.type === 'pointerup' && mv <= 7 && !pt.size) { const i = ctAtXY(...o); if (i >= 0) ctTap(i); else if (CT && !CT.mode) { CT.sel = -1; ctR(); } } };
  ctc.addEventListener('pointerup', up); ctc.addEventListener('pointercancel', up); ctc.addEventListener('wheel', e => { e.preventDefault(); CTV.k *= Math.exp(-e.deltaY / 500); ctFit(); }, { passive: false }); }
$('ctp').addEventListener('change', e => {
  if (!CT) return; const C = E.city(CT.p); if (e.target.id === 'ctnm') { C.nm = e.target.value.trim().slice(0, 24); return ctDid('', 'The name was saved'); }
  if (e.target.id === 'ctfl') { const f = e.target.files?.[0], p = CT.p; if (!f) return; const u = URL.createObjectURL(f), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); toast('This file is not a picture, choose another one', 1); }; im.onload = () => { URL.revokeObjectURL(u); const c = document.createElement('canvas'); c.width = 60; c.height = 42; const k = Math.max(60 / im.width, 42 / im.height), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 60, 42); x.drawImage(im, 30 - im.width * k / 2, 21 - im.height * k / 2, im.width * k, im.height * k); const T = E.city(p); if (T) { T.em = c.toDataURL('image/jpeg', .85); ctDid('', 'The picture is on the flag'); } }; im.src = u; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && CT && $('modal').hidden && $('fight').hidden) act.ctx(); });
Object.assign(act, {
  ct(v) { const p = +v; if (!E.city(p)) return toast('This is not a capital', 1); const on = !!CT; CT = { p, sel: -1, mode: '', br: '', tab: 'b' }; $('city').hidden = false; ctw = 0; ctSize(); CTV.x = CTV.y = 0; CTV.k = clamp(Math.min(ctw / (9 * TW * 1.25), cth / (9 * TH * 2.2)), 1.12, 1.5); ctWk = ''; $('ctp').scrollTop = 0; ctR(); if (!on) requestAnimationFrame(ctLoop); $('cttop').querySelector('[data-a=ctx]').focus({ preventScroll: true }); },
  ctx() { CT = null; $('city').hidden = true; dirty = true; if (S) render(); }, ctt() { act.pp(); ctR(); }, ctz(v) { CTV.k *= +v > 0 ? 1.3 : 1 / 1.3; ctFit(); },
  cts(v) { CT.tab = v; CT.mode = ''; CT.sel = -1; $('ctp').scrollTop = 0; ctR(); }, cta() { CT.sel = -1; CT.del = 0; ctR(); }, ctg(v) { CT.sel = +v; CT.del = 0; const [x, y] = ctXY(+v); CTV.x = -x * CTV.k; CTV.y = -y * CTV.k; ctFit(); $('ctp').scrollTop = 0; ctR(); },
  ctu(v) { ctDid(E.cityUp(CT.p, +v), 'Construction started'); }, ctn(k) { ctDid(E.cityUp(CT.p, CT.sel, k), 'Construction started'); }, ctf(v) { ctDid(E.cityRush(CT.p, +v)); }, ctm(v) { CT.mode = +v < 0 ? '' : 'move'; CT.del = 0; ctR(); },
  ctr(v) { if (!CT.del) { CT.del = 1; return ctR(); } CT.del = 0; CT.sel = -1; ctDid(E.cityDel(CT.p, +v), 'The building was demolished'); }, cty(v) { const [k, n] = v.split(' '); E.city(CT.p)[k] = +n; ctDid(''); }, ctd(v) { const on = CT.mode === 'dec' && CT.br === v; CT.mode = on ? '' : 'dec'; CT.br = on ? '' : v; CT.sel = -1; ctR(); }, ctd0(v) { ctDid(E.cityDec(CT.p, +v, '')); }, cte() { E.city(CT.p).em = ''; ctDid('', 'The picture was removed'); }
});


/* live.js */
/* Canlı xəritə və dost otağı. Hər vilayət 5 real qəsəbədən ibarətdir: hamısını alan oyunçu qonşu vilayətə keçir.
   Server yoxdur: hər oyunçu yalnız öz sənədini yazır, yerin sahibi onu ən son tutandır. Vaxt real saatla hesablanır,
   ona görə canlı xəritə oyun bağlı olanda da davam edir. Dost otağında isə siz yox ikən hər şey dayanır. */
const Live = (() => {
  const H = 36e5, MAXL = 10, B = {
    ev: { n: 'Houses', d: 'population limit +30%', c: 90 }, baz: { n: 'Market', d: 'income +20%', c: 120 }, kaz: { n: 'Barracks', d: 'soldiers train 15% faster', c: 110 }, zav: { n: 'Arms factory', d: 'attack power +6%', c: 160 }, qal: { n: 'Fortress', d: 'defence +20%', c: 130 }
  }, BK = Object.keys(B), LORD = ['Black Bey', 'Grey Wolf', 'Iron Khan', 'White Falcon', 'Old Lion', 'Storm Bey', 'Golden Dragon', 'Night Rider'];
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), hash = n => { let x = (n + 1) * 2654435761 >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  const K = (p, i) => p * 5 + i, pOf = k => Math.floor(k / 5), iOf = k => k % 5, name = k => E.towns(pOf(k))[iOf(k)], room = w => w.key !== 'dunya';
  const base = k => { const t = E.townOf(pOf(k), iOf(k))?.[3] || 600; return Math.round(cl(350 + 22 * Math.sqrt(t), 500, 5000)); };
  const capP = (k, x) => base(k) * (1 + .3 * x.b.ev), cost = (k, l) => Math.round(B[k].c * Math.pow(1.7, l)), time = l => 6e4 * Math.pow(1.6, l);
  const keys = w => Object.keys(w.pl).map(Number), lv = (w, b) => Math.max(0, ...keys(w).map(k => w.pl[k].b[b])), pop = w => keys(w).reduce((s, k) => s + w.pl[k].p, 0);
  const inc = w => keys(w).reduce((s, k) => s + w.pl[k].p * 1.2 * (1 + .2 * w.pl[k].b.baz), 0), rnd = w => (w.sd = (w.sd * 16807 + 11) % 2147483647) / 2147483647;
  const ctv = (w, k) => w.ct?.[k] || 0, ct = (w, k, n) => { (w.ct ??= {})[k] = ctv(w, k) + n; };
  const nb = p => { const L = E.P(p)[8]; if (L?.length) return L; const [, , x, y] = E.P(p), d = []; for (let i = 0; E.P(i); i++) if (i !== p) d.push([Math.hypot((E.P(i)[2] - x) * Math.cos(y / 57.3), E.P(i)[3] - y), i]); return d.sort((a, b) => a[0] - b[0]).slice(0, 3).map(q => q[1]); };
  const full = (w, p) => [0, 1, 2, 3, 4].every(i => w.pl[K(p, i)]), fin = w => w.f.length;
  // kompüterin rəqibləri: hər vilayətdə 2–3 bəy. Bitirdiyiniz vilayət çoxaldıqca güclənirlər
  const lord = k => { const p = pOf(k), n = 2 + (hash(p) > .5 ? 1 : 0), j = Math.floor(hash(k * 3 + 1) * n); return LORD[Math.floor(hash(p * 7 + 2) * 8 + j * 3) % 8]; };
  const botMen = (w, k, t) => { const f = base(k) * .085 * (.55 + .9 * hash(k * 5 + 3)) * (1 + .4 * fin(w)) * (1 + Math.min(1.5, Math.max(0, t - w.c) / H * .015)), h = w.hb[k]; return Math.max(8, Math.round(f - (h ? h[0] * Math.max(0, 1 - (t - h[1]) / (2 * H)) : 0))); };
  const defOf = (w, k) => (w.m * .5 + w.pl[k].p * .03) * (1 + .2 * w.pl[k].b.qal) * 1.15;
  const say = (w, s, t, bad) => { w.lg.unshift([t, s, bad ? 1 : 0]); w.lg.length = Math.min(14, w.lg.length); };
  const mk = (k, t, p, b) => ({ t, p: p ?? base(k) * .55, b: b || { ev: 0, baz: 0, kaz: 0, zav: 0, qal: 0 }, q: null });
  /* başlanğıc yeri təsadüfidir, amma başqa oyunçu varsa, çox vaxt onun yaxınlığına düşür ki, qarşılaşa biləsiniz */
  function spawn(key, V, t, R = Math.random) {
    const taken = V.own, near = [...new Set([...taken.keys()].map(pOf))]; let C = null; if (near.length && (key !== 'dunya' || R() < .75)) { const s = near[Math.floor(R() * near.length)], a = new Set([s, ...nb(s)]); for (const x of [...a]) for (const y of nb(x)) a.add(y); C = [...a]; }
    let N = 0; while (E.P(N)) N++; let k = -1; for (let i = 0; i < 400 && k < 0; i++) { const p = C && i < 200 ? C[Math.floor(R() * C.length)] : Math.floor(R() * N), q = K(p, Math.floor(R() * 5)); if (((E.P(p)[8]?.length && E.townOf(p, 4)) || i > 300) && !taken.has(q)) k = q; }
    return { key, c: t, at: t, on: t, m: 160, $: 600, tq: null, pl: { [k]: mk(k, t) }, f: [], a: [], sn: [], hb: {}, lg: [[t, `${name(k)} is your first town`, 0]], b: t, sd: 1 + Math.floor(R() * 2e9), nx: t + 3 * H, cd: 0, out: 0 };
  }
  // vaxtı irəli apar: əhali və pul artır, tikili və təlim bitir, qonşu bəylər hücum edir
  function evolve(w, t, solo) {
    if (!(t > w.at)) return w; const gap = t - w.at; if (room(w) && gap > 9e4) { for (const k of keys(w)) if (w.pl[k].q) w.pl[k].q.e += gap; if (w.tq) w.tq.e += gap; w.nx += gap; w.cd += gap; for (const k in w.hb) w.hb[k][1] += gap; w.c += gap; w.at = t; return w; }
    const st = Math.max(6e4, gap / 500); let a = w.at, g = 0;
    while (a < t && g++ < 4000) {
      let n = Math.min(t, a + st); for (const k of keys(w)) { const q = w.pl[k].q; if (q && q.e > a && q.e < n) n = q.e; } if (w.tq && w.tq.e > a && w.tq.e < n) n = w.tq.e; if (!solo && w.nx > a && w.nx < n) n = w.nx; const h = (n - a) / H; w.$ += inc(w) * h;
      for (const k of keys(w)) { const x = w.pl[k], c = capP(k, x); if (x.p < c) x.p = Math.min(c, c / (1 + (c / Math.max(1, x.p) - 1) * Math.exp(-.5 * h))); if (x.q && x.q.e <= n) { x.b[x.q.k] = Math.min(MAXL, x.b[x.q.k] + 1); ct(w, 'bl', 1); if (!solo) say(w, `${name(k)}: ${B[x.q.k].n} is ready`, n); x.q = null; } }
      if (w.tq && w.tq.e <= n) { w.m += w.tq.n; ct(w, 'tr', w.tq.n); if (!solo) say(w, `${PL(w.tq.n, 'soldiers')} are ready`, n); w.tq = null; }
      if (!solo && w.nx <= n) { raid(w, n); w.nx = n + (2 + 3 * rnd(w)) * H; } a = n;
    } w.at = t; return w;
  }
  function raid(w, t) { // kompüter hücumu: yalnız bitməmiş vilayətdə, son qəsəbəni almır
    const L = keys(w).filter(k => !full(w, pOf(k)) && t - w.pl[k].t > 6e5); if (!L.length || t - w.c < 2 * H) return; const k = L[Math.floor(rnd(w) * L.length)], p = pOf(k), e = [0, 1, 2, 3, 4].map(i => K(p, i)).filter(q => !w.pl[q]).sort((a, b) => botMen(w, b, t) - botMen(w, a, t))[0], n = botMen(w, e, t) * (.5 + .7 * rnd(w)), d = defOf(w, k);
    if (n > d && keys(w).length > 1) { delete w.pl[k]; w.m = Math.round(w.m * .85); say(w, `${lord(e)} captured ${name(k)}`, t, 1); } else { const l = Math.round(Math.min(w.m * .1, n * .2)); w.m -= l; say(w, `${lord(e)} attacked ${name(k)} and was beaten back. Losses: ${l}`, t); }
  }
  const num = (x, a, b, d = 0) => { x = +x; return Number.isFinite(x) ? cl(x, a, b) : d; };
  // başqa oyunçunun məlumatına etibar yoxdur: hər rəqəm yoxlanır
  function clean(w, now) {
    if (!w || typeof w !== 'object' || !w.pl || typeof w.pl !== 'object') return null; const o = { key: String(w.key || '').slice(0, 24), c: num(w.c, 0, now), at: num(w.at, 0, now, now), on: num(w.on, 0, now), m: num(w.m, 0, 1e8), $: num(w.$, 0, 1e13), tq: null, pl: {}, f: [], a: [], sn: Array.isArray(w.sn) ? w.sn.slice(-120).map(String) : [], b: num(w.b, 0, now), hb: {}, lg: [], sd: 1, nx: 9e15, cd: 0, out: w.out ? 1 : 0 }; let n = 0;
    for (const k in w.pl) { const x = w.pl[k], q = +k; if (!Number.isInteger(q) || q < 0 || !E.P(pOf(q)) || !x || n++ > 600) continue; const t = num(x.t, 0, 9e15); if (t > now + 6e4) continue; const b = {}; for (const j of BK) b[j] = Math.round(num(x.b?.[j], 0, MAXL)); o.pl[q] = { t, p: num(x.p, 1, 3e4, 1), b, q: null }; }
    if (Array.isArray(w.f)) o.f = w.f.filter(p => Number.isInteger(p) && E.P(p)).slice(0, 500); if (Array.isArray(w.a)) o.a = w.a.slice(-30).filter(r => r && typeof r.i === 'string' && typeof r.u === 'string').map(r => ({ i: r.i.slice(0, 20), u: r.u, k: Math.round(num(r.k, 0, 1e6)), w: r.w ? 1 : 0, l: num(r.l, 0, 1e8), t: num(r.t, 0, now) })); return o;
  }
  function parse(u, j, now) { try { const d = JSON.parse(j), w = {}; for (const k of Object.keys(d.w || {}).slice(0, 6)) { const c = clean(d.w[k], now); if (c) { c.key = k; w[k] = c; } } return { u: String(u), n: String(d.n || '').replace(/\s+/g, ' ').trim().slice(0, 24) || 'Commander', w }; } catch { return null; } }
  function world(docs, key, me, myId) { // yer → sahib: ən son tutan
    const own = new Map(), P = []; for (const d of docs) if (d && d.u !== myId && d.w[key] && !d.w[key].out) { P.push(d); for (const k of keys(d.w[key])) { const t = d.w[key].pl[k].t, o = own.get(k); if (!o || t > o.t || (t === o.t && d.u > o.u)) own.set(k, { u: d.u, t, d }); } }
    if (me) for (const k of keys(me)) { const o = own.get(k); if (!o || me.pl[k].t >= o.t) own.set(k, { u: myId, t: me.pl[k].t }); } return { own, P };
  }
  function merge(w, docs, id, t) { // başqalarının mənə etdiyi hücumlar və əlimdən çıxan yerlər
    for (const d of docs) { const o = d && d.u !== id && d.w[w.key]; if (!o) continue; for (const r of o.a) if (r.u === id && !w.sn.includes(r.i)) { w.sn.push(r.i); w.sn = w.sn.slice(-120); if (r.t < (w.b || 0)) continue; const l = Math.round(Math.min(r.l, w.m * .6)); w.m -= l; say(w, r.w ? `${d.n} took ${name(r.k)} from you. Losses: ${l}` : `${d.n} attacked ${name(r.k)}, you beat them back. Losses: ${l}`, r.t, r.w); } }
    const V = world(docs, w.key, w, id); for (const k of keys(w)) if (V.own.get(k).u !== id) delete w.pl[k]; if (!keys(w).length) w.out = 1; return world(docs, w.key, w, id);
  }
  const reach = (w, p) => keys(w).some(k => pOf(k) === p) || w.f.some(f => nb(f).includes(p));
  const online = (o, t) => t - o.on < 9e4;
  function foe(w, V, k, t) { // hədəfin müdafiəsi
    const o = V.own.get(k); if (o?.d) { const c = evolve(clean(o.d.w[w.key], t), t, 1); for (const a of [w.a, ...V.P.map(d => d.w[w.key].a)]) for (const r of a) if (r.u === o.u && !c.sn.includes(r.i) && r.t >= c.b) c.m -= Math.min(r.l, c.m * .6); return { n: o.d.n, u: o.u, d: defOf(c, k), w: c, x: c.pl[k], no: room(w) && !online(o.d.w[w.key], t) ? 'This player is not in the game now: absent friends are protected in a room' : t - c.c < H ? 'New player: protected for the first hour' : t - c.pl[k].t < 6e5 ? 'Just captured: protected for 10 minutes' : '' }; }
    return { n: lord(k), d: botMen(w, k, t) * 1.1, bot: 1, no: '' };
  }
  const whyNo = (w, V, k, t) => { if (w.pl[k]) return 'Bu yer sizindir'; if (!reach(w, pOf(k))) return 'Finish your current province first, then move to a neighbour'; if (w.m < 20) return 'You need at least 20 soldiers'; if (t < w.cd) return `Army is resting: ${PL(Math.ceil((w.cd - t) / 1000), 'seconds')}`; return foe(w, V, k, t).no; };
  const force = (w, s) => Math.round(w.m * s) * (1 + .06 * lv(w, 'zav'));
  function attack(w, V, k, s, t, R = Math.random) {
    const e = whyNo(w, V, k, t); if (e) return { e }; const f = foe(w, V, k, t), n = Math.round(w.m * s), a = force(w, s) * (.88 + .24 * R()), win = a > f.d, l = Math.round(win ? n * cl(.65 * f.d / a, .05, .65) : n * cl(.45 + .3 * (1 - a / f.d), .45, .75)); w.m -= l; w.cd = t + 2e4; const p = pOf(k), r = { win, l, f }; w.c = Math.min(w.c, f.bot ? w.c : t - H);
    if (!f.bot) { w.a.push({ i: 'h' + t.toString(36) + Math.floor(R() * 1e6).toString(36), u: f.u, k, w: win ? 1 : 0, l: Math.round(f.w.m * (win ? .35 : cl(.25 * a / f.d, .05, .25))), t }); w.a = w.a.slice(-30); }
    if (win) { ct(w, 'tk', 1); const b = f.x ? Object.fromEntries(BK.map(j => [j, Math.max(0, f.x.b[j] - 1)])) : null; w.pl[k] = mk(k, t, f.x ? f.x.p * .85 : base(k) * .5, b); delete w.hb[k]; r.$ = Math.round(base(k) * .15 + (f.w ? f.w.$ * .1 : 0)); w.$ += r.$; say(w, `${name(k)} captured (${f.n}). Losses: ${l}`, t); if (full(w, p) && !w.f.includes(p)) { w.f.push(p); r.fin = Math.round(400 * Math.pow(1.35, w.f.length - 1)); w.$ += r.fin; say(w, `${E.P(p)[0]} province is all yours`, t); } }
    else { if (f.bot) w.hb[k] = [f.d * cl(.5 * a / f.d, .1, .5), t]; say(w, `${name(k)} not captured (${f.n}). Losses: ${l}`, t, 1); } return r;
  }
  function build(w, k, b, t) { const x = w.pl[k]; if (!x || !B[b]) return 'Bu yer sizin deyil'; if (x.q) return 'Something is already being built here'; const l = x.b[b], c = cost(b, l); if (l >= MAXL) return 'Already at the top level'; if (w.$ < c) return 'Not enough money'; w.$ -= c; x.q = { k: b, s: t, e: t + time(l) }; return ''; }
  const tMax = w => Math.max(0, Math.floor(Math.min(w.$ / 4, pop(w) * .3 - w.m))), tTime = (w, n) => n * 900 / (1 + .15 * lv(w, 'kaz'));
  function train(w, n, t) { n = Math.floor(n); if (w.tq) return 'Training is already under way'; if (!(n > 0) || n > tMax(w)) return w.$ < 4 ? 'Not enough money' : 'Not enough people for that many soldiers: build houses or capture more towns'; w.$ -= n * 4; const s = pop(w); for (const k of keys(w)) w.pl[k].p = Math.max(50, w.pl[k].p * (1 - n / s * .5)); w.tq = { n, s: t, e: t + tTime(w, n) }; return ''; }
  /* görevlər: eyni anda üç dənə, w.gq = [{k, a: başlanğıc, g: hədəf}], w.gn: bitənlərin sayı, w.ct: sayğaclar */
  const Q = { tut: { v: w => ctv(w, 'tk'), g: (a, w) => a + 1 + Math.min(4, Math.floor((w.gn || 0) / 4)), r: 1.5 }, tik: { v: w => ctv(w, 'bl'), g: a => a + 3, r: 1 }, tel: { v: w => ctv(w, 'tr'), g: (a, w) => a + Math.max(50, Math.round(pop(w) * .08 / 10) * 10), r: 1 }, eha: { v: pop, g: a => Math.ceil(a * 1.25 / 50) * 50, r: 1.1 }, gel: { v: inc, g: a => Math.ceil(a * 1.3 / 50) * 50, r: 1.1 }, vil: { v: fin, g: a => a + 1, r: 2.5 }, ord: { v: w => w.m, g: a => Math.ceil((a * 1.3 + 60) / 10) * 10, r: 1 }, qal: { v: w => lv(w, 'qal'), g: a => a + 1, ok: w => lv(w, 'qal') < MAXL, r: .9 } };
  const nq = (w, no) => { const C = Object.keys(Q).filter(k => k !== no && !w.gq.some(x => x.k === k) && (!Q[k].ok || Q[k].ok(w))), k = C[Math.floor(Math.random() * C.length)], a = Q[k].v(w); return { k, a, g: Q[k].g(a, w) }; };
  function quests(w) { if (!Array.isArray(w.gq)) w.gq = []; w.gq = w.gq.filter(x => Q[x.k]); while (w.gq.length < 3) w.gq.push(nq(w)); return w.gq.map((x, i) => { const v = Q[x.k].v(w); return { ...x, i, v, p: cl((v - x.a) / Math.max(1, x.g - x.a), 0, 1), done: v >= x.g, $: Math.round(Math.max(120, inc(w) * .12) * Q[x.k].r / 10) * 10 }; }); }
  function claim(w, i) { const x = quests(w)[i]; if (!x?.done) return 0; w.$ += x.$; w.gn = (w.gn || 0) + 1; w.gq[i] = nq(w, x.k); return x.$; }
  const power = w => w.m * (1 + .06 * lv(w, 'zav')) + keys(w).length * 40;
  return { quests, claim, B, BK, MAXL, K, pOf, iOf, name, base, capP, cost, time, keys, lv, pop, inc, nb, full, lord, botMen, defOf, spawn, evolve, clean, parse, world, merge, reach, online, foe, whyNo, force, attack, build, train, tMax, tTime, power, room };
})();
/* ---- ekran ---- */
let LV = null; // {key, w: mənim dünyam, D: başqaları, V: sahiblər, p: seçilmiş vilayət, con, rd: server oxundu}
let lvS = { w: {}, r: [] }; try { const s = JSON.parse(localStorage.getItem('taley-live')); if (s?.w && Array.isArray(s.r)) lvS = s; } catch { }
const lvKeep = () => { try { localStorage.setItem('taley-live', JSON.stringify(lvS)); } catch { } }, lvNow = () => Date.now();
document.body.insertAdjacentHTML('beforeend', '<section id="live" class="lv" hidden aria-label="Live map"><header id="lvtop"></header><div id="lvst"><canvas id="lvc" aria-label="Live map. You can also pick places from the list below"></canvas><div id="lvz"><button data-a="lvz" data-v="1" aria-label="Zoom in">+</button><button data-a="lvz" data-v="-1" aria-label="Zoom out">−</button><button data-a="lvme" aria-label="My places">◎</button></div></div><div id="lvp"></div></section>');
const lvc = $('lvc'), lx = lvc.getContext('2d'), LVV = { x: 0, y: 0, k: 1 }; let lvw = 0, lvh = 0, lvD = true;
const lvT = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return s < 60 ? `${s} s` : s < 3600 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min`; };
const lvAgo = t => { const m = Math.floor((lvNow() - t) / 6e4); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ago` : `${Math.floor(m / 1440)} days ago`; };
const lvRoom = () => LV && LV.key !== 'dunya', lvId = () => lvN()?.id || 'me', lvCol = u => { let h = 7; for (const c of String(u)) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${70 + h % 230} 45% 58%)`; };
/* ---------- xəritə ---------- */
function lvFit(p) { if (!shp[p]) return; const b = shp[p].b, w = Math.max(1.5, b[2] - b[0]), h = Math.max(1.5, b[3] - b[1]); LVV.k = clamp(Math.min(lvw / w, lvh / h) * .72, 1, 400); LVV.x = (b[0] + b[2]) / 2; LVV.y = (b[1] + b[3]) / 2; lvD = true; }
function lvDraw() {
  const { x, y, k } = LVV, d = devicePixelRatio || 1, x0 = x - lvw / 2 / k, x1 = x + lvw / 2 / k, y0 = y - lvh / 2 / k, y1 = y + lvh / 2 / k, own = LV.V.own, w = LV.w, me = lvId(), low = k < 4, seen = [], cut = new Set([...own.keys()].map(Live.pOf)); cut.add(LV.p);
  lx.setTransform(1, 0, 0, 1, 0, 0); lx.fillStyle = '#3b4c53'; lx.fillRect(0, 0, lvc.width, lvc.height); lx.setTransform(d * k, 0, 0, d * k, d * (lvw / 2 - x * k), d * (lvh / 2 - y * k)); lx.lineWidth = .8 / k; lx.strokeStyle = '#4a3b1e90';
  shp.forEach((s, i) => {
    const b = s.b; if (b[2] < x0 || b[0] > x1 || b[3] < y0 || b[1] > y1) return; const pa = low ? s.low : s.path; lx.fillStyle = Live.reach(w, i) ? '#e6d6a8' : '#a99c7c'; lx.fill(pa);
    if (cut.has(i)) { lx.save(); lx.clip(pa); twnCells(i).forEach((P, n) => { if (P.length < 3) return; const o = own.get(Live.K(i, n)); lx.beginPath(); P.forEach((q, j) => j ? lx.lineTo(q[0], q[1]) : lx.moveTo(q[0], q[1])); lx.closePath(); if (o) { lx.fillStyle = o.u === me ? '#d8392b' : lvCol(o.u); lx.fill(); } lx.stroke(); }); lx.restore(); }
    lx.stroke(pa); if ((b[2] - b[0]) * k > 90) seen.push(i);
  });
  lx.strokeStyle = '#fff3cf'; lx.lineWidth = 3 / k; lx.stroke(shp[LV.p].path); lx.setTransform(d, 0, 0, d, 0, 0); lx.textAlign = 'center'; lx.lineJoin = 'round'; const bx = [], t = lvNow();
  const put = (s, X0, Y0, f, c) => { lx.font = f; const m = lx.measureText(s).width / 2 + 3; if (bx.some(b => Math.abs(b[0] - X0) < b[2] + m && Math.abs(b[1] - Y0) < 17)) return 0; bx.push([X0, Y0, m]); lx.lineWidth = 3.5; lx.strokeStyle = '#1c1a16'; lx.strokeText(s, X0, Y0); lx.fillStyle = c; lx.fillText(s, X0, Y0); return 1; };
  const lab = i => { const wd = (shp[i].b[2] - shp[i].b[0]) * k; if (wd > 150 && cut.has(i)) twnPt(i).forEach((q, n) => { const kk = Live.K(i, n), o = own.get(kk), sx = (q[0] - x) * k + lvw / 2, sy = (q[1] - y) * k + lvh / 2; if (put(Live.name(kk), sx, sy, '600 14px "Fira Sans",sans-serif', '#fff')) put(o?.u === me ? 'Yours' : o ? o.d.n : nf(Math.round(Live.botMen(w, kk, t) * .22) * 5), sx, sy + 17, '13px "Fira Sans",sans-serif', '#ffe2a0'); }); else put(E.P(i)[0], ((shp[i].b[0] + shp[i].b[2]) / 2 - LVV.x) * k + lvw / 2, ((shp[i].b[1] + shp[i].b[3]) / 2 - LVV.y) * k + lvh / 2, '600 14px "Fira Sans",sans-serif', '#fff'); };
  if (seen.includes(LV.p)) lab(LV.p); for (const i of seen) if (i !== LV.p) lab(i);
  for (const p of new Set(Live.keys(w).map(Live.pOf))) { if ((shp[p].b[2] - shp[p].b[0]) * k > 60) continue; const c = shp[p].c, sx = (c[0] - x) * k + lvw / 2, sy = (c[1] - y) * k + lvh / 2; lx.strokeStyle = '#fff'; lx.lineWidth = 2; lx.fillStyle = '#d8392b'; lx.beginPath(); lx.arc(sx, sy, 5, 0, 7); lx.fill(); lx.stroke(); }
}
function lvSize() { const r = $('lvst').getBoundingClientRect(), d = devicePixelRatio || 1; if (!r.width) return; const f = !lvw; lvw = r.width; lvh = r.height; lvc.width = lvw * d; lvc.height = lvh * d; lvD = true; if (f && LV?.p >= 0) lvFit(LV.p); }
new ResizeObserver(lvSize).observe($('lvst'));
function lvLoop() { if (!LV) return; requestAnimationFrame(lvLoop); if (lvD && lvw && LV.w) { lvD = false; lvDraw(); } }
{ const pts = new Map(); let mv = 0, pin = 0; const pos = e => { const r = lvc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  lvc.addEventListener('pointerdown', e => { lvc.setPointerCapture(e.pointerId); pts.set(e.pointerId, pos(e)); if (pts.size === 1) mv = pin = 0; });
  lvc.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const q = pos(e); pts.set(e.pointerId, q); mv += Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) lvZoom(d / pin, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pin = d; } else { LVV.x -= (q[0] - p[0]) / LVV.k; LVV.y -= (q[1] - p[1]) / LVV.k; lvD = true; } });
  const up = e => { const h = pts.delete(e.pointerId); pin = 0; if (h && LV?.w && e.type === 'pointerup' && mv < (e.pointerType === 'mouse' ? 8 : 16)) { const [px, py] = pos(e), x = (px - lvw / 2) / LVV.k + LVV.x, y = (py - lvh / 2) / LVV.k + LVV.y; lx.save(); lx.setTransform(1, 0, 0, 1, 0, 0); const i = shp.findIndex(s => x >= s.b[0] && x <= s.b[2] && y >= s.b[1] && y <= s.b[3] && lx.isPointInPath(s.path, x, y)); lx.restore(); if (i >= 0) { LV.p = i; LV.s = 0; lvD = true; lvR(1); } } if (pts.size) mv = 99; }; lvc.addEventListener('pointerup', up); lvc.addEventListener('pointercancel', up);
  lvc.addEventListener('wheel', e => { e.preventDefault(); lvZoom(Math.exp(-e.deltaY / 500), ...pos(e)); }, { passive: false }); }
function lvZoom(f, px = lvw / 2, py = lvh / 2) { const k = LVV.k; LVV.k = clamp(k * f, Math.max(.3, lvw / 2200), 400); const a = px - lvw / 2, b = py - lvh / 2; LVV.x += a / k - a / LVV.k; LVV.y += b / k - b / LVV.k; lvD = true; }
/* ---------- panel ---------- */
const lvE = e => `<b data-e="${e}">${lvT(e - lvNow())}</b>`;
function lvTown(k) { // bir qəsəbə: sahibi, müdafiəsi və nə etmək olar
  const w = LV.w, x = w.pl[k], t = lvNow(), n = esc(Live.name(k));
  if (x) return `<div class="lvt"><div class="item"><div><h3>${n}</h3><small>Your town. Population <span data-n="${k}">${nf(x.p)}</span>, limit ${nf(Live.capP(k, x))}</small></div>${btn('lvs', LV.s === k ? 'Close' : 'Build', LV.s === k ? -1 : k, x.q ? '' : 'go')}</div>${x.q ? `<small>Building ${Live.B[x.q.k].n}: ${lvE(x.q.e)}</small>` : ''}${LV.s === k ? Live.BK.map(b => { const l = x.b[b], c = Live.cost(b, l); return `<div class="item"><div><b>${Live.B[b].n}, level ${l}</b><small>Each level: ${Live.B[b].d}</small></div>${btn('lvb', l >= Live.MAXL ? 'Full' : `${nf(c)} coins<br><small>${lvT(Live.time(l))}</small>`, k + ' ' + b, '', x.q ? 'Something is already being built here' : l >= Live.MAXL ? 'Already at the top level' : w.$ < c ? 'Not enough money' : '')}</div>`; }).join('') : ''}</div>`;
  const f = Live.foe(w, LV.V, k, t), no = Live.whyNo(w, LV.V, k, t), a = Live.force(w, 1) / Math.max(1, f.d), cd = t < w.cd;
  return `<div class="lvt"><div class="item"><div><h3>${n}</h3><small>${f.bot ? 'Computer' : 'Player'}: ${esc(f.n)}. Defence about ${nf(Math.round(f.d / 5) * 5)}</small><small class="${a > 1.15 ? 'good' : a > .9 ? '' : 'bad'}">${a > 1.15 ? 'You win if everyone goes' : a > .9 ? 'The odds are even' : 'You are not strong enough yet'}</small></div><div class="row">${btn('lva', 'With everyone', k + ' 1', a > .9 ? 'go' : '', no && !cd ? no : '')}${btn('lva', 'With half', k + ' .5', '', no && !cd ? no : '')}</div></div></div>`;
}
const LQ = { tut: g => `Capture ${g} towns`, tik: g => `Finish ${g} buildings`, tel: g => `Train ${PL(nf(g), 'soldiers')}`, eha: (g, x) => `Reach ${nf(x.g)} people`, gel: (g, x) => `Reach an income of ${nf(x.g)} coins per hour`, vil: () => 'Take a whole province', ord: (g, x) => `Grow the army to ${PL(nf(x.g), 'soldiers')}`, qal: (g, x) => `Raise a fortress to level ${x.g}` };
const lvQ = w => `<div id="lvq"><h3>Quests</h3><small>Finished: ${w.gn || 0}</small>${Live.quests(w).map(x => `<div class="item gv"><div><b>${LQ[x.k](x.g - x.a, x)}</b><div class="bar"><i style="width:${Math.floor(x.p * 20) * 5}%"></i></div><small>Reward: ${nf(Math.round(x.$ / 50) * 50)} coins</small></div>${x.done ? btn('lvq', 'Claim', x.i, 'go') : ''}</div>`).join('')}</div>`;
const lvSt = () => { const s = Net.worlds() ? null : Net.p2p()?.st(LV.key); return !s ? '' : `<b>${s.n ? 'Connected to your friend' : s.up ? 'The room is open, waiting for your friend' : 'Joining the room…'}</b>`; };
const lvCn = p => DATA.find(r => r[1] === E.P(p)[1])?.[3] || '';
const lvKod = () => !lvRoom() ? '' : `<div class="buy" id="lvkod"><small>Room code</small><p class="lvkod">${esc(LV.key.slice(1).toUpperCase())}</p>${lvSt()}<div class="row">${btn('lvcp', 'Copy code', 'k', 'go gr')}${window.claude ? '' : btn('lvcp', 'Copy link', 'l', 'gr')}</div><small>Your friend types this code in «Live game» and presses «Join», or opens the link. While you are away nothing grows here and nobody can attack you.</small></div>`;
function lvPanel() {
  const w = LV.w, p = LV.p, ks = Live.keys(w), mine = [0, 1, 2, 3, 4].filter(i => w.pl[Live.K(p, i)]).length, mx = Live.tMax(w), act1 = [...new Set(ks.map(Live.pOf))].find(q => !Live.full(w, q)), nxt = [...new Set(w.f.flatMap(Live.nb))].filter(q => !Live.full(w, q)).slice(0, 8), W = lvN();
  if (w.out) return `<h2>All your towns were taken</h2><p>Start again from a new random place. You also get extra money.</p>${btn('lvrs', 'Start again', '', 'go')}`;
  const P = LV.V.P.map(d => ({ d, o: d.w[LV.key] })).map(x => ({ ...x, n: Live.keys(x.o).filter(k => LV.V.own.get(k)?.u === x.d.u) })).filter(x => x.n.length).sort((a, b) => b.o.f.length - a.o.f.length || b.n.length - a.n.length).slice(0, 30);
  return `${lvKod()}${!W ? `<div class="buy"><b>${lvRoom() ? 'This room is on this device' : 'You are playing against computer rivals now'}</b><small>${Net.state === 'login' ? 'Sign in to see other players.' : Net.state === 'wait' ? 'Connecting to other players…' : 'Playing with other people is not switched on here yet.'}</small>${Net.state === 'login' ? btn('gin', 'Sign in with Google', '', 'go') : ''}</div>` : ''}
  <div><h2>${esc(E.P(p)[0])}</h2>${lvCn(p) ? `<b>${esc(lvCn(p))}</b>` : ''}<small>${mine === 5 ? 'This province is all yours. Neighbouring provinces are open.' : Live.reach(w, p) ? `You hold ${mine} of the 5 towns here. Take them all to open the neighbouring provinces.` : 'Locked. Finish your current province first, then move next door.'}</small><div class="bar" style="margin-top:8px"><i style="width:${mine * 20}%"></i></div></div>
  <div class="buy"><h3>Army</h3>${w.tq ? `<p>Training ${PL(nf(w.tq.n), 'soldiers')}: ${lvE(w.tq.e)}</p>` : `<small>A soldier costs 4 coins. At most 3 in 10 people can be soldiers.</small><div class="row">${[20, 100, 500].map(n => btn('lvt', nf(n), n, 'gr', n > mx ? 'Not enough money or people' : '')).join('')}${btn('lvt', 'As many as I can', 'max', 'go gr', mx < 1 ? 'Not enough money or people' : '')}</div>`}</div>
  <div>${[0, 1, 2, 3, 4].map(i => lvTown(Live.K(p, i))).join('')}</div>
  ${act1 !== undefined && act1 !== p ? btn('lvg', `My unfinished province: ${esc(E.P(act1)[0])}`, act1) : ''}${act1 === undefined && nxt.length ? `<div><h3>Choose the next province</h3><div class="row" style="margin-top:8px">${nxt.map(q => btn('lvg', esc(E.P(q)[0]), q)).join('')}</div></div>` : ''}
  ${lvQ(w)}
  <div><h3>Players</h3>${P.length ? P.map(x => `<div class="item"><div><b><i class="lvdot" style="background:${lvCol(x.d.u)}"></i>${esc(x.d.n)}</b><small>${x.n.length} towns, ${PL(x.o.f.length, 'provinces')}, ${Live.online(x.o, lvNow()) ? 'in the game' : lvAgo(x.o.on)}</small></div>${btn('lvg', 'View', Live.pOf(x.n[0]))}</div>`).join('') : '<small>No other players yet.</small>'}</div>
  <div><h3>Latest events</h3>${w.lg.map(([t, s, b]) => `<p class="lvl${b ? ' bad' : ''}">${esc(s)} <small>${lvAgo(t)}</small></p>`).join('')}</div>`;
}
let lvH = ''; function lvR(top) {
  if (!LV) return; const w = LV.w; if (!w) { $('lvtop').innerHTML = `<div><h2>${lvRoom() ? 'Friends\' room' : 'Live map'}</h2><small>Loading…</small></div>${btn('lvx', 'Exit')}`; $('lvp').innerHTML = lvH = ''; return; }
  const h = `<div><h2>${lvRoom() ? `Room ${esc(LV.key.slice(1).toUpperCase())}` : 'Live map'}</h2><small>${Live.keys(w).length} towns, ${PL(w.f.length, 'provinces')}</small></div><p><b>${num(w.$)}</b><small>coins, +${num(Live.inc(w))}/h</small></p><p><b>${num(w.m)}</b><small>soldiers</small></p><p><b>${num(Live.pop(w))}</b><small>population</small></p>${btn('lvx', 'Exit')}`;
  const tp = $('lvtop'); if (tp.querySelector('[data-a=lvx]') && tp.children.length === 5) { const d = document.createElement('div'); d.innerHTML = h; for (let i = 0; i < 4; i++) if (tp.children[i].innerHTML !== d.children[i].innerHTML) tp.children[i].innerHTML = d.children[i].innerHTML; } else tp.innerHTML = h;
  const n = lvPanel(), el = $('lvp'), key = n.replace(/<b data-e="\d+">[^<]*<\/b>|<span data-n="\d+">[^<]*<\/span>/g, ''); if (key !== lvH && (!busy || top)) { const y = el.scrollTop, a = document.activeElement?.closest?.('#lvp [data-a]'), s = a && [a.dataset.a, a.dataset.v]; lvH = key; el.innerHTML = n; el.scrollTop = top === 1 ? 0 : y; if (s) [...el.querySelectorAll('[data-a]')].find(b => b.dataset.a === s[0] && b.dataset.v === s[1])?.focus({ preventScroll: true }); }
  for (const b of el.querySelectorAll('[data-e]')) b.textContent = lvT(+b.dataset.e - lvNow()); for (const b of el.querySelectorAll('[data-n]')) if (w.pl[b.dataset.n]) b.textContent = nf(w.pl[b.dataset.n].p);
}
/* ---------- qoşulma və yadda saxlama ---------- */
/* bir cihazda iki hesab: hər hesabın öz dünyası olsun (köhnəsi serverdə qalır) */
const lvN = () => Net.worlds() || (lvRoom() ? Net.p2p() : null); // otaq hesabsız da işləyir
function lvUsr() { const id = Net.worlds()?.id; if (!id || lvS.u === id) return; if (lvS.u) { lvS = { w: {}, r: [] }; if (LV) { LV.w = null; LV.p = -1; } } lvS.u = id; lvKeep(); }
const lvC = new Map(); function lvParse([u, j]) { const o = lvC.get(u); if (o && o.j === j) return o.d; const d = typeof j === 'string' && j.length < 4e5 ? Live.parse(u, j, lvNow()) : null; lvC.set(u, { j, d }); return d; }
const lvBest = (a, b) => !a || !b ? a || b : a.b !== b.b ? (!a.out !== !b.out ? (a.out ? b : a) : a.b < b.b ? a : b) : (a.ac || 0) !== (b.ac || 0) ? ((a.ac || 0) > (b.ac || 0) ? a : b) : a.at >= b.at ? a : b;
async function lvCon() { // başqa oyunçulara qoşul; server cavab verməyincə ora heç nə yazılmır
  const L = LV, W = lvN(); L.con = W?.id || ''; L.offs?.(); L.offs = null; L.rd = 0; L.D = []; if (!W) return; lvUsr();
  try {
    const j = await W.own(L.key); if (LV !== L || lvN() !== W) return; let r = null; try { const a = j ? JSON.parse(j).w : {}; r = a[L.key]; for (const k in a) if (/^R[a-z0-9]{4,10}$/.test(k) && !lvS.r.includes(k)) lvS.r.push(k); } catch { } if (r && (typeof r.pl !== 'object' || !Array.isArray(r.f))) r = null; const o = L.w; L.w = lvBest(o || lvS.w[L.key], r) || null; if (o !== L.w && L.w && !L.w.out) { L.p = Live.pOf(Live.keys(L.w)[0]); lvFit(L.p); }
    L.offs = W.sub(L.key, A => { if (LV !== L) return; L.D = A.map(lvParse).filter(Boolean); const f = !L.rd; L.rd = 1; if (!L.w) lvNew(); lvMerge(); if (f) { lvPut(); if (L.w.out) lvR(1); } lvR(); });
  } catch { L.con = '?'; setTimeout(() => { if (LV === L) L.con = '-'; }, 15000); }
}
function lvNew(bonus = 0) { const L = LV; L.w = Live.spawn(L.key, Live.world(L.D, L.key, null, lvId()), lvNow()); L.w.b = L.w.c; L.w.$ += bonus; L.p = Live.pOf(Live.keys(L.w)[0]); lvS.w[L.key] = L.w; lvKeep(); if (lvw) lvFit(L.p); }
function lvMerge() { const L = LV; if (!L?.w) return; Live.evolve(L.w, lvNow()); L.V = L.w.out ? Live.world(L.D, L.key, L.w, lvId()) : Live.merge(L.w, L.D, lvId(), lvNow()); lvD = true; }
let lvPT = 0, lvPA = 0; function lvPut(now) { // öz sənədimi yaz: hərəkətdən sonra, sakit vaxtda dəqiqədə bir
  const L = LV; if (!L?.w) return; L.w.on = L.w.at; lvS.w[L.key] = L.w; lvKeep(); const W = lvN(); if (!W || !L.rd || W.id !== L.con) return; clearTimeout(lvPT); const go = () => { lvPA = Date.now(); W.put(L.key, store.nick || 'Commander', JSON.parse(JSON.stringify(L.w, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 100) / 100 : v))).catch(() => { }); }; const d = 1500 - (Date.now() - lvPA); if (now || d <= 0) go(); else lvPT = setTimeout(go, d);
}
const lvAct = () => { LV.w.ac = lvNow(); lvMerge(); lvPut(); lvR(2); };
let lvTk = 0; setInterval(() => { const L = LV; if (!L) return; lvTk++; if ((lvN()?.id || '') !== L.con && L.con !== '?') lvCon(); if (!L.w) { if (lvTk > 9 || (!lvN() && Net.state !== 'wait')) { L.w = lvS.w[L.key] || null; if (!L.w) lvNew(); L.p = L.p < 0 ? Live.pOf(Live.keys(L.w)[0] ?? 0) : L.p; lvFit(L.p); lvMerge(); lvR(1); } return; }
  const n = Live.keys(L.w).length, g = L.w.lg[0]; Live.evolve(L.w, lvNow()); if (n !== Live.keys(L.w).length || lvTk % 20 === 0) lvMerge(); if (g !== L.w.lg[0]) { lvD = true; lvPut(); if (L.w.lg[0][2]) toast(L.w.lg[0][1], 1); } if (lvTk % 55 === 0) lvPut(); lvR(); }, 1000);
function lvOpen(key) { if (!ready) return toast('The map is still loading', 1); if (LV) act.lvx(); if (typeof CT !== 'undefined' && CT) act.ctx(); if (spd) spd0 = spd; spd = 0; if (!$('modal').hidden) closeD(); LV = { key, w: null, D: [], V: { own: new Map(), P: [] }, p: -1, s: -1, con: '-', rd: 0 }; lvTk = 0; $('live').hidden = false; lvH = ''; lvSize(); const o = lvS.w[key]; if (o) { LV.w = o; LV.p = Live.pOf(Live.keys(o)[0] ?? 0); lvMerge(); if (!o.out) { LV.p = Live.keys(o).map(Live.pOf).find(p => !Live.full(o, p)) ?? LV.p; } if (lvw) lvFit(LV.p); } if (key !== 'dunya' && !lvS.r.includes(key)) { lvS.r.push(key); lvKeep(); } lvR(1); lvLoop(); $('live').querySelector('[data-a=lvx]')?.focus(); }
Object.assign(act, {
  lvq(v) { lvMerge(); const n = Live.claim(LV.w, +v); if (!n) return; Snd.play('coin'); toast(`Quest reward: +${nf(n)} coins`); lvAct(); },
  lvo: v => lvOpen(v), lvx() { if (!LV) return; if (LV.w) { lvMerge(); lvPut(1); } LV.offs?.(); LV = null; $('live').hidden = true; render(1); dirty = true; }, lvz: v => lvZoom(+v > 0 ? 1.6 : 1 / 1.6), lvg(v) { LV.p = +v; LV.s = -1; lvFit(LV.p); lvR(1); },
  lvme() { const k = Live.keys(LV.w || { pl: {} }), a = k.map(Live.pOf); if (a.length) act.lvg(a.find(p => !Live.full(LV.w, p)) ?? a[0]); }, lvs(v) { LV.s = +v; lvR(2); },
  lvb(v) { const [k, b] = v.split(' '); Live.evolve(LV.w, lvNow()); const e = Live.build(LV.w, +k, b, lvNow()); if (e) return toast(e, 1); Snd.play('build'); lvAct(); }, lvt(v) { Live.evolve(LV.w, lvNow()); const e = Live.train(LV.w, v === 'max' ? Live.tMax(LV.w) : +v, lvNow()); if (e) return toast(e, 1); lvAct(); },
  lva(v) { const [k, s] = v.split(' '); lvMerge(); if (LV.w.out) return lvR(1); const r = Live.attack(LV.w, LV.V, +k, +s, lvNow()); if (r.e) return toast(r.e, 1); Snd.play(r.win ? 'win' : 'lose'); toast(r.win ? `${Live.name(+k)} is yours. Losses: ${PL(nf(r.l), 'soldiers')}, loot: ${nf(r.$)} coins${r.fin ? `. Province finished: +${nf(r.fin)} coins, neighbouring provinces opened!` : ''}` : `${Live.name(+k)} not captured. Losses: ${PL(nf(r.l), 'soldiers')}`, r.win ? 0 : 1); lvAct(); },
  lvrs() { const m = LV.w.$; lvNew(Math.min(5000, Math.round(m * .3))); LV.w.ac = lvNow(); lvMerge(); lvPut(1); lvR(1); },
  lvmk() { if (lvS.r.length >= 5) return toast('You can have up to 5 rooms. Delete one first', 1); const x = $('lvcd')?.value.trim() || '', g = x ? lvCode() : mkCode(6); if (!g) return toast('The code has 4–10 letters and digits', 1); if (lvS.r.includes('R' + g)) return toast('You already have a room with this code', 1); lvOpen('R' + g); },
  lvjn() { const g = lvCode(); if (!g) return toast(!$('lvcd').value.trim() ? 'Type your friend\'s code first' : 'The code has 4–10 letters and digits', 1); if (lvS.r.length >= 5 && !lvS.r.includes('R' + g)) return toast('You can have up to 5 rooms. Delete one first', 1); lvOpen('R' + g); },
  async lvcp(v) { const c = LV.key.slice(1), k = v !== 'l', t = k ? c.toUpperCase() : location.origin + location.pathname + '#R-' + c; try { await navigator.clipboard.writeText(t); toast(k ? 'Code copied, send it to your friend' : 'Link copied, send it to your friend'); } catch { toast(t); } },
  lvdq(v) { dialog(`<h2>Delete room ${esc(v.slice(1).toUpperCase())}?</h2><p>Your towns, army and money in this room will be deleted. This cannot be undone.</p><div class="row">${btn('lvdl', 'Delete', v, 'war')}${btn('close', 'Keep')}</div>`); },
  async lvdl(v) { closeD(); try { await (Net.worlds() || Net.p2p())?.del(v); } catch { return toast('No internet, the room was not deleted', 1); } delete lvS.w[v]; lvS.r = lvS.r.filter(k => k !== v); lvKeep(); render(1); toast('Room deleted'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && LV && $('modal').hidden) act.lvx(); if (e.key === 'Enter' && e.target.id === 'lvcd') act.lvjn(); });
document.addEventListener('visibilitychange', () => { if (LV?.w) { lvMerge(); lvPut(document.hidden); lvR(); } });
const lvCode = () => okG($('lvcd').value.trim().replace(/[İI]/g, 'i').toLowerCase().replace(/^.*#r-/, '').replace(/ı/g, 'i')); // Azərbaycan klaviaturasında ı/İ kodu pozmasın
const lvInfo = k => { const w = lvS.w[k]; return !w ? 'You have not started yet' : w.out ? 'Your towns were taken' : `${Live.keys(w).length} towns, ${PL(w.f.length, 'provinces')}`; };
const liveT = () => (lvUsr(), `<h2>Live game</h2><div class="buy" style="margin:10px 0"><h2>Room with a friend</h2><p>Open a room, send the code to your friend and play on one map.</p><label class="f" for="nick">Your name<input type="text" id="nick" maxlength="20" value="${esc(store.nick || '')}" placeholder="Commander"></label><small>The room is saved. Nothing grows while you are away.</small>${lvS.r.map(k => `<div class="item"><div><b>${esc(k.slice(1).toUpperCase())}</b><small>${lvInfo(k)}</small></div><div class="row">${btn('lvo', 'Continue', k, 'go')}${btn('lvdq', 'Delete', k)}</div></div>`).join('')}${Net.worlds() || Net.p2p() ? `<label class="f" for="lvcd">Room code<input type="text" id="lvcd" maxlength="80" placeholder="For example: DOST2026" autocapitalize="characters" autocomplete="off"></label><div class="row">${btn('lvmk', 'Open room', '', 'go gr')}${btn('lvjn', 'Join', '', 'gr')}</div><small><b>To open a room:</b> type your own code or leave it empty and the game gives you one. <b>To join:</b> type your friend's code.</small>` : Net.state === 'login' ? `<small>Sign in to use rooms.</small>${btn('gin', 'Sign in with Google', '', 'go')}` : `<small>${Net.state === 'wait' ? 'Connecting…' : 'Rooms are not switched on here yet.'}</small>`}</div>
  <div class="buy"><h2>Live map</h2>${Net.worlds() ? '' : `<small>${Net.state === 'login' ? 'Sign in to see other players.' : Net.state === 'wait' && !Net.p2on() ? 'Connecting to other players…' : 'For now there are computer rivals here. To play with a friend, open a room below.'}</small>`}<p>${Net.worlds() ? 'All players share one world. ' : ''}Your starting place is random. Finish a province, then move to the next one.</p><small>${lvInfo('dunya')}. Time runs even when you leave: buildings finish, people and money grow.</small>${btn('lvo', lvS.w.dunya ? 'Continue' : 'Start', 'dunya', 'go')}</div>`);

