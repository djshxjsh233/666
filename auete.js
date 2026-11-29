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

// 相对 URL 补 host + 列表解析
var PRE = 'var _u=/^https?:/.test(input)?input:HOST+input;';
var LIST_PARSE = 'let d=[];let $=cheerio.load(getHtml(_u));$("li[data-tid]").each(function(){let a=$(this).find("a.pic").first();let img=a.find("img").first();let hr=a.attr("href")||"";let nm=img.attr("title")||$(this).find("h2 a").attr("title")||$(this).find("h2 a").text()||"";let pic=img.attr("src")||"";let rem=$(this).find(".hdtag").first().text()||"";d.push({vod_id:hr,vod_name:nm,vod_pic:pic,vod_remarks:rem,vod_content:""});});let result={page:MY_PAGE,pagecount:1,limit:MY_LIMIT,total:d.length};result.list=d;setResult2(result);';

rule.一级 = 'js:' + PRE + LIST_PARSE;
rule.搜索 = 'js:' + PRE + LIST_PARSE;

rule.二级 = 'js:' + PRE + 'let $=cheerio.load(getHtml(_u));let card=$(".detail-main-card").first();let nm=card.attr("data-pname")||$(".detail-title").text()||"";let pc=card.attr("data-ppic")||"";let desc=$("meta[property=og:description]").attr("content")||"";let eps=[];$("a[href*=\'play-\']").each(function(){let hr=$(this).attr("href")||"";if(/play-\\d+-\\d+\\.html/.test(hr))eps.push({title:$(this).text()||"",url:hr});});let result={list:[{vod_id:input,vod_name:nm,vod_pic:pc,vod_remarks:"",vod_content:desc,vod_play_from:"Auete",vod_play_url:eps.map(function(p){return p.title+"$"+p.url}).join("#")}]};setResult2(result);';

rule.lazy = 'js:' + PRE + 'let html=getHtml(_u);let m=html.match(/now=base64decode\\("([^"]*)"\\)/);if(m){let v=atob(m[1]);if(v)return v}return"";';
