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
        'Accept-Language':'zh-CN,zh;q=0.9',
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

var V = 'var _ck=getItem("cookie","");if(!_ck||_ck.indexOf("__cdn_verified")<0){var _h=fetch(HOST+"/");if(_h.indexOf("Checking your browser")>=0||_h.indexOf("正在验证")>=0){var _a=_h.match(/TS = "(\\d+)"/),_b=_h.match(/SIG = "([0-9a-f]+)"/),_df=_h.match(/DIFF = "(\\w+)"/),_md=_h.match(/MODE = "(\\w+)"/);if(_a&&_b&&_df&&_md){var _ts=_a[1],_sg=_b[1],_dfl=_df[1],_mdl=_md[1],_n=0;while(_n<3000000){if(CryptoJS.SHA256(_sg+_n).toString().substring(0,_dfl.length)===_dfl)break;_n++}var _o={headers:Object.assign({},rule.headers,{"Cookie":"__cdn_pow="+_ts+"_"+_mdl+"_"+_n+"_"+_sg}),redirect:false,withHeaders:true};var _rs=fetch(HOST+"/type/1.html",_o),_sc="";try{var _rj=JSON.parse(_rs);for(var _k in _rj){if(_k.toLowerCase()==="set-cookie")_sc=_rj[_k]}}catch(_x){}var _m=String(_sc).match(/__cdn_verified=([^;]+)/);if(_m)setItem("cookie","__cdn_verified="+_m[1])}}}';

var LIST_PARSE = 'let d=[];let html=getHtml(input);if(!html)html="";if(html.length<600)_dbg.push("len"+html.length);if(html.indexOf("kmisUrl")>=0)_dbg.push("x");if(html.indexOf("Checking")>=0||html.indexOf("正在验证")>=0)_dbg.push("CHAL");var _ck2=getItem("cookie","");_dbg.push("ck"+( _ck2?("Y"+_ck2.length):"N"));let $=cheerio.load(html);$.root.find(".stui-vodlist__box").each(function(){let a=$(this).find(".title a").first();let img=$(this).find(".stui-vodlist__thumb").first();let txt=$(this).find(".pic-text").first();let hr=a.attr("href")||"";let id=hr.split("/detail/")[1]?hr.split("/detail/")[1].split(".html")[0]:"";d.push({vod_id:id,vod_name:a.text()||"",vod_pic:img.attr("data-original")||"",vod_remarks:txt.text()||"",vod_content:""});});if(d.length===0){d.push({vod_id:"dbg",vod_name:"DBG["+_dbg.join(",")+"]",vod_pic:"",vod_remarks:"len"+html.length,vod_content:html.substring(0,400)});}let result={page:MY_PAGE,pagecount:1,limit:MY_LIMIT,total:d.length};result.list=d;setResult2(result);';

rule.一级 = 'js:var _h0="";var _dbg=[];' + V + LIST_PARSE;
rule.搜索 = 'js:var _h0="";var _dbg=[];' + V + LIST_PARSE;

rule.二级 = 'js:' + V + 'let $=cheerio.load(getHtml(input));let playList=[];let title=$(".vod-info h1.title").first().text()||"";let desc=$(".detail-content").first().text()||"";let pic=$("#js-poster-img").attr("data-original")||"";let id=input.split("/detail/")[1]?input.split("/detail/")[1].split(".html")[0]:"";$.root.find("a").each(function(){let hr=$(this).attr("href")||"";if(/^\\/w\\/\\d+-\\d+-\\d+\\.html/.test(hr)){playList.push({url:HOST+hr,title:$(this).text()||""});}});let result={list:[{vod_id:id,vod_name:title,vod_pic:pic,vod_remarks:"",vod_content:desc,vod_play_from:"立播",vod_play_url:playList.map(function(p){return p.title+"$"+p.url}).join("#")}]};setResult2(result);';

rule.lazy = 'js:' + V + 'let html=getHtml(input);let mm=html.match(/player_aaaa=(\\{[\\s\\S]*?\\})<\\/script>/);if(mm){try{let pa=JSON.parse(mm[1]);if(pa.url)return pa.url}catch(e){}}return"";';
