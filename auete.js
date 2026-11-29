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
    二级:'',
    搜索:'',
};

// 列表解析：用引擎全局 pdfa/pdfh/pd
var LIST = 'js:var html=getHtml(input);var arr=pdfa(html,"li[data-tid]");var d=[];for(var i=0;i<arr.length;i++){var it=arr[i];d.push({vod_id:pd(it,"a.pic&&href",MY_URL),vod_name:pdfh(it,"h2 a&&Text"),vod_pic:pd(it,"img&&src",MY_URL),vod_remarks:pdfh(it,".hdtag&&Text")});}setResult2({page:MY_PAGE,pagecount:1,limit:MY_LIMIT,total:d.length,list:d});';

rule.一级 = LIST;
rule.搜索 = LIST;

// 详情：标题/图/简介/剧集
rule.二级 = 'js:var html=getHtml(input);var nm=pdfh(html,".detail-main-card&&data-pname")||pdfh(html,"h1.detail-title&&Text");var pic=pd(html,".detail-poster img&&src",input);var desc=pdfh(html,"meta[property=og:description]&&content");var arr=pdfa(html,".episode-list a");var eps=[];for(var i=0;i<arr.length;i++){var u=pd(arr[i],"body&&href",input);if(u)eps.push(pdfh(arr[i],"body&&Text")+"$"+u);}setResult2({list:[{vod_id:input,vod_name:nm,vod_pic:pic,vod_remarks:"",vod_content:desc,vod_play_from:"Auete",vod_play_url:eps.join("#")}]});';

// 播放：取播放页 base64 m3u8，赋值给 input
rule.lazy = 'js:var h=getHtml(input);var m=h.match(/now=base64decode\\("([^"]*)"\\)/);if(m){input=base64Decode(m[1])}';
