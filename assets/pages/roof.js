Site.page("Roof", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Projects"],"self":["Roof"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[3,[1,"div",0,0,0,[3,[1,"div",0,0,0,[7,[1,"a",0,{"href":[["give"]]},0,[1]],1]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[1,"div",0,0,0,[[1,"img",0,{"src":[["photo"]],"alt":[["alt"]],"style":["width: ",["size"],"; height: 100%; object-fit: cover; object-position: ",["pos"],"; display: block"]},0,[]]]],1,[1,"div",0,0,0,[1,[3,["photos"],"p",[" ",[1,"button",{"type":"button"},{"aria-label":[["p","alt"]],"aria-pressed":[["p","on"]],"style":["padding: 0; border: 3px solid ",["p","line"],"; border-radius: 12px; overflow: hidden; background: #00574B; cursor: pointer"]},{"click":["p","pick"]},[[1,"img",{"loading":"lazy","decoding":"async","alt":"","style":"width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block"},{"src":[["p","src"]]},null,[]]]]," "]],1]],1]],1]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["costLink"]]},0,[1]],3]],1]],1]],3]],1,[4,"Footer",{"self":["Roof"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { i: 0 };
}
renderVals() {
const i = this.state.i;
const list = [
['roof.webp?v=be7155939578b33f', 'عمال يرفعون ألواح سقف خشبي لبيت', '50% 40%', '100%'],
['roof-nail.webp?v=48db8aa518505e4c', 'متطوع بسترة متراحمون يدق مسمارًا في ألواح السقف', '50% 50%', '72%'],
['roof-card.webp?v=340af17b6058eb9c', 'عامل فوق الجدار يستلم لوح خشب', '50% 50%', '72%']
];
const photos = list.map(([id, alt, pos, size], n) => ({ src: 'assets/img/' + id, alt: alt, pos: pos, size: size, on: n === i, line: n === i ? '#FFC867' : 'transparent', pick: () => this.setState({ i: n }) }));
const costLink = 'https://wa.me/201050929665?text=' + encodeURIComponent('السلام عليكم، أريد معرفة تفاصيل تكلفة سقف الفيوم، يوليو 2026، بمبلغ 29,175 ج.م.');
const give = DCLogic.give('سقف لبيت');
return { photos: photos, photo: photos[i].src, alt: photos[i].alt, pos: photos[i].pos, size: photos[i].size, give: give, costLink: costLink };
}
}
return Component;
});
Site.start("Roof");
