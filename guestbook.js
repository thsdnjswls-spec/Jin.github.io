// 방명록과 글 요청. 저장 서비스를 연결하기 전에는 입력 칸이 잠겨 있어요.
// 연결할 때: window.GUESTBOOK_STORE = {list(kind) → Promise<배열>, add(kind, 항목) → Promise}
// 주소 뒤에 ?preview=1 을 붙이면 예시 글로 화면을 미리 볼 수 있어요(저장되지 않음).
(function(){
  var preview=new URLSearchParams(location.search).get("preview")==="1";
  var samples={
    guest:[
      {name:"예시1",text:"SQL 공부하다가 들렀어요. 잘 보고 갑니다!",date:"2026-12-27"},
      {name:"예시2",text:"그림이 있어서 이해가 쏙쏙 돼요",date:"2026-12-26"},
      {name:"예시3",text:"해운대 맛집지도 기다리고 있을게요",date:"2026-12-26"},
      {name:"예시4",text:"난방비 글 보고 보일러 설정 바꿨어요",date:"2026-12-25"},
      {name:"예시5",text:"1등으로 발자국 남기고 가요",date:"2026-12-24"}
    ],
    request:[
      {name:"예시1",cat:"SQL",text:"윈도우 함수를 쉽게 설명해 주세요.",date:"2026-12-27",status:"접수"},
      {name:"예시2",cat:"맛집",text:"해운대역 근처에서 혼자 밥 먹기 좋은 곳이 궁금해요.",date:"2026-12-26",status:"작성 중"},
      {name:"예시3",cat:"SQL",text:"JOIN이 너무 헷갈려요. 그림으로 보고 싶어요.",date:"2026-12-24",status:"완료"}
    ]
  };
  var store=window.GUESTBOOK_STORE||(preview?{
    list:function(k){return Promise.resolve(samples[k]);},
    add:function(){return Promise.resolve();}
  }:null);
  var stateClass={"접수":"wait","작성 중":"doing","완료":"done"};
  function el(tag,text,cls){var e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;}
  function row(kind,p){
    var li=el("li","");
    if(kind==="request"){
      var top=el("div","","req-top");
      top.append(el("span",p.cat,"tag"),el("span",p.status,"state "+(stateClass[p.status]||"wait")));
      li.append(top);
    }
    li.append(el("span",p.text,"msg"),el("small",p.name+" · "+p.date));
    return li;
  }
  document.querySelectorAll("[data-guestbook]").forEach(function(box){
    var kind=box.dataset.guestbook, form=box.querySelector("form"), ul=box.querySelector("ul"), note=box.querySelector(".note");
    var text=form.elements.text, count=form.querySelector(".count");
    function counter(){if(count)count.textContent=text.value.length+" / "+text.maxLength;}
    text.addEventListener("input",counter);counter();
    if(!store){
      form.querySelector("fieldset").disabled=true;
      note.textContent="지금 준비하고 있어요. 곧 열게요!";
      return;
    }
    store.list(kind).then(function(items){
      ul.textContent="";
      items.slice(0,kind==="guest"?5:20).forEach(function(p){ul.append(row(kind,p));});
      if(!items.length) ul.append(el("li","아직 글이 없어요. 첫 글을 남겨 주세요!"));
    }).catch(function(){note.textContent="글을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.";});
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var item={name:form.elements.name.value.trim(),text:text.value.trim()};
      if(form.elements.cat) item.cat=form.elements.cat.value;
      if(!item.name||!item.text){note.textContent="닉네임과 내용을 모두 적어 주세요.";return;}
      var btn=form.querySelector("button");btn.disabled=true;
      store.add(kind,item).then(function(){
        form.reset();counter();
        note.textContent=preview?"미리보기라서 저장되지는 않았어요.":"고마워요! Jin이 확인한 뒤 공개돼요.";
      }).catch(function(){note.textContent="보내지 못했어요. 잠시 뒤 다시 시도해 주세요.";})
      .then(function(){btn.disabled=false;});
    });
  });
})();
