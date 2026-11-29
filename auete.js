var rule = {
    title:'Auete奥特┃不卡',
    host:'https://au325.com',
    homeUrl:'/',
    searchUrl:'/search.php?searchword=**',
    searchable:1,
    quickSearch:1,
    filterable:0,
    url:'/fyclass/index(fypage==1?"":fypage).html',
    headers:{
        'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer':'https://au325.com/',
        'Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
    timeout:15000,
    class_name:'电影&电视剧&动漫&综艺',
    class_url:'Movie&Tv&Dm&Zy',
    limit:20,
    play_parse:true,
    推荐:'',
    lazy:'',
    一级:'',
    二级:{
        title:'h1.detail-title&&Text',
        img:'.detail-poster img&&src',
        content:'meta[property=og:description]&&content',
        tabs:'.play-card .card-header b',
        lists:'.play-card:eq(#id) .episode-list a',
        list_text:'body&&Text',
        list_url:'body&&href'
    },
    搜索:'',
};

var PROBE = 'js:var r=[];r.push("dollar="+(typeof $));r.push("pdfa="+(typeof pdfa));r.push("pdfh="+(typeof pdfh));r.push("pd="+(typeof pd));r.push("getHtml="+(typeof getHtml));r.push("request="+(typeof request));r.push("cheerio="+(typeof cheerio));r.push("HOST="+(typeof HOST));r.push("b64="+(typeof base64Decode));var d=[{vod_id:"z",vod_name:"PROBE "+r.join(" | "),vod_pic:"",vod_remarks:"probe",vod_content:""}];setResult2({page:1,pagecount:1,limit:20,total:1,list:d});';

rule.一级 = PROBE;
rule.搜索 = PROBE;
rule.lazy = '';
