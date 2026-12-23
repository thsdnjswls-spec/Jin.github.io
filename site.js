(function(){
  var names={sql:"SQL",it:"IT·컴퓨터",life:"생활 꿀팁",history:"역사·상식",science:"과학"};
  var list=document.getElementById("list"), q=document.getElementById("q");
  var cat=new URLSearchParams(location.search).get("c");
  if(!names[cat]) cat=null;
  var title=document.getElementById("list-title");
  if(cat&&title){title.textContent=names[cat]+" 글 목록";document.title=names[cat]+" - Jin의 지식창고";}
  document.querySelectorAll(".topics a").forEach(function(a){
    if(a.dataset.c===(cat||"all")&&title) a.setAttribute("aria-current","page");
  });
  // 최신 날짜 먼저, 날짜가 같으면 posts.js에 적힌 순서
  var posts=window.POSTS.slice().sort(function(a,b){return b.date.localeCompare(a.date);});
  function el(tag,text,cls){var e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;}
  function draw(){
    var word=q?q.value.trim().toLowerCase():"";
    var shown=posts.filter(function(p){
      return (!cat||p.cat===cat)&&(p.title+" "+p.desc).toLowerCase().indexOf(word)>-1;
    });
    if(list.dataset.limit&&!word) shown=shown.slice(0,+list.dataset.limit);
    list.textContent="";
    shown.forEach(function(p){
      var a=el("a","","card");a.href=p.url;
      a.append(el("span",names[p.cat],"tag"),el("strong",p.title),el("span",p.desc),el("small",p.date));
      list.append(a);
    });
    if(!shown.length) list.append(el("p",word?"찾는 글이 없어요. 다른 말로 검색해 보세요.":"아직 글이 없어요. 곧 채워 둘게요."));
  }
  if(q) q.addEventListener("input",draw);
  draw();
})();
