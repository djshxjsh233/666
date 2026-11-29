import cheerio from "./cheerio.min.js";
import 模板 from "./模板.js";

var powCookie = "";
function solvePow() {
    if (powCookie) return powCookie;
    var html = fetch(host + "/");
    if (html.indexOf("Checking your browser") < 0 && html.indexOf("正在验证") < 0) return "";
    var ts = html.match(/TS = "(\d+)"/);
    var sig = html.match(/SIG = "([0-9a-f]+)"/);
    var diff = html.match(/DIFF = "(\w+)"/);
    var mode = html.match(/MODE = "(\w+)"/);
    if (!ts || !sig || !diff || !mode) return "";
    ts = ts[1]; sig = sig[1]; diff = diff[1]; mode = mode[1];
    var nonce = 0;
    while (nonce < 1000000) {
        var h = CryptoJS.SHA256(sig + nonce).toString();
        if (h.substring(0, diff.length) === diff) {
            powCookie = "__cdn_pow=" + ts + "_" + mode + "_" + nonce + "_" + sig;
            return powCookie;
        }
        nonce++;
    }
    return "";
}

function fetch2(url) {
    if (!powCookie) solvePow();
    if (powCookie) {
        fetch_params.headers = fetch_params.headers || {};
        fetch_params.headers["Cookie"] = powCookie;
    }
    return fetch(url);
}

var rule = {
    title:'立播┃不卡',
    host:'https://www.libvio.pw',
    homeUrl:'/',
    searchUrl:'/search/-------------.html',
    searchable:1,
    quickSearch:1,
    filterable:0,
    url:'/type/fyclass.html',
    headers:{
        'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer':'https://www.libvio.pw/',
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

rule.一级 = 'js:let d=[];let html=fetch2(input);let $=cheerio.load(html);$.root.find(".stui-vodlist__box").each(function(){let a=$(this).find(".title a").first();let img=$(this).find(".stui-vodlist__thumb").first();let txt=$(this).find(".pic-text").first();let id=a.attr("href").split("/detail/")[1].split(".html")[0];d.push({vod_id:id,vod_name:a.text()||"",vod_pic:img.attr("data-original")||"",vod_remarks:txt.text()||"",vod_content:""});});let result={page:MY_PAGE,pagecount:1,limit:MY_LIMIT,total:d.length};result.list=d;setResult2(result);';

rule.搜索 = 'js:let d=[];let html=fetch2(input);let $=cheerio.load(html);$.root.find(".stui-vodlist__box").each(function(){let a=$(this).find(".title a").first();let img=$(this).find(".stui-vodlist__thumb").first();let txt=$(this).find(".pic-text").first();let id=a.attr("href").split("/detail/")[1].split(".html")[0];d.push({vod_id:id,vod_name:a.text()||"",vod_pic:img.attr("data-original")||"",vod_remarks:txt.text()||"",vod_content:""});});let result={page:MY_PAGE,pagecount:1,limit:MY_LIMIT,total:d.length};result.list=d;setResult2(result);';

rule.二级 = 'js:let $=cheerio.load(fetch2(input));let playList=[];let title=$(".vod-info h1.title").first().text()||"";let desc=$(".detail-content").first().text()||"";let pic=$("#js-poster-img").attr("data-original")||"";let id=input.split("/detail/")[1].split(".html")[0];$.root.find(".stui-content__playlist a, .playlist-panel .stui-content__playlist a").each(function(){let txt=$(this).text()||"";let href=$(this).attr("href")||"";playList.push({url:host+href,title:txt});});if(playList.length===0){$.root.find(".playlist-panel a").each(function(){let txt=$(this).text()||"";let href=$(this).attr("href")||"";playList.push({url:host+href,title:txt});});}let result={list:[{vod_id:id,vod_name:title,vod_pic:pic,vod_remarks:"",vod_content:desc,vod_play_from:"立播",vod_play_url:playList.map(function(p){return p.title+"$"+p.url}).join("#")}]};setResult2(result);';

rule.lazy = 'js:let html=fetch2(input);let m=html.match(/vr2\.php\?url=([^"&]+)/);if(m){return decodeURIComponent(m[1])}return"";';
