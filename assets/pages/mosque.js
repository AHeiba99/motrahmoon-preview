Site.page("Mosque", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Projects"],"self":["Mosque"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[1,"div",0,0,0,[11,[1,"a",0,{"href":[["give"]]},0,[1]],3]],3]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[[1,"img",0,{"src":[["photo"]],"alt":[["alt"]],"style":["width: ",["size"],"; height: 100%; object-fit: cover; object-position: ",["pos"],"; display: block"]},0,[]]]],1,[1,"div",0,0,0,[1,[3,["photos"],"p",[" ",[1,"button",{"type":"button"},{"aria-label":[["p","alt"]],"aria-pressed":[["p","on"]],"style":["padding: 0; border: 3px solid ",["p","line"],"; border-radius: 12px; overflow: hidden; background: #E6F0EC; cursor: pointer"]},{"click":["p","pick"]},[[1,"img",{"loading":"lazy","decoding":"async","alt":"","style":"width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block"},{"src":[["p","src"]]},null,[]]]]," "]],3]],1]],1,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["costLink"]]},0,[1]],11]],1]],1]],3]],1,[4,"Footer",{"self":["Mosque"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { i: 0 };
}
renderVals() {
const i = this.state.i;
const list = [
['mosque.webp?v=0973276920f3c314', 'عمال يصبون خرسانة سقف مسجد', '50% 25%', '100%'],
['africa-wall.webp?v=0b62fdf68c16b46f', 'بناء جدار من الطوب لمسجد في ملاوي', '25% 50%', '100%']
];
const photos = list.map(([id, alt, pos, size], n) => ({ src: 'assets/img/' + id, alt: alt, pos: pos, size: size, on: n === i, line: n === i ? '#00574B' : 'transparent', pick: () => this.setState({ i: n }) }));
const costLink = 'https://wa.me/201050929665?text=' + encodeURIComponent('السلام عليكم، أريد معرفة تفاصيل تكلفة مسجد الفيوم، أبريل 2026، بمبلغ 100,000 ج.م.');
const give = DCLogic.give('بناء مسجد');
return { photos: photos, photo: photos[i].src, alt: photos[i].alt, pos: photos[i].pos, size: photos[i].size, give: give, costLink: costLink };
}
}
return Component;
});
Site.start("Mosque");
