var rule = {
    title:'立播┃不卡',
    host:'https://www.libvio.pw',
    homeUrl:'/',
    searchUrl:'/search/**----------fypage---.html',
    searchable:1,
    quickSearch:1,
    filterable:0,
    url:'/type/fyclass-fypage.html',
    headers:{
        'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer':'https://www.libvio.pw/',
        'Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
    timeout:15000,
    class_name:'电影&剧集&番剧&日韩&欧美',
    class_url:'1&2&4&15&16',
    limit:18,
    play_parse:true,
    推荐:'',
    lazy:'',
    一级:'',
    二级:'',
    搜索:'',
};

var CHK = 'js:var _b=[];' +
 '_b.push("fetch="+(typeof fetch));' +
 '_b.push("getHtml="+(typeof getHtml));' +
 '_b.push("getItem="+(typeof getItem));' +
 '_b.push("setItem="+(typeof setItem));' +
 '_b.push("CryptoJS="+(typeof CryptoJS));' +
 '_b.push("cjsSHA="+(typeof CryptoJS!=="undefined"&&CryptoJS&&CryptoJS.SHA256?"Y":"N"));' +
 '_b.push("cheerio="+(typeof cheerio));' +
 '_b.push("HOST="+(typeof HOST));' +
 '_b.push("MY_PAGE="+(typeof MY_PAGE));' +
 '_b.push("MY_LIMIT="+(typeof MY_LIMIT));' +
 '_b.push("setResult2="+(typeof setResult2));' +
 '_b.push("req="+(typeof req));' +
 'var d=[{vod_id:"dbg",vod_name:"CHK "+_b.join(" "),vod_pic:"",vod_remarks:"diag",vod_content:"",vod_id2:""}];' +
 'setResult2({page:1,pagecount:1,limit:20,total:1,list:d});';

rule.一级 = CHK;
rule.搜索 = CHK;

rule.二级 = 'js:setResult2({list:[{vod_id:"x",vod_name:"detail-dbg",vod_pic:"",vod_remarks:"",vod_content:"",vod_play_from:"立播",vod_play_url:""}]});';
rule.lazy = 'js:return "";';
