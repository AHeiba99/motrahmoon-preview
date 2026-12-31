Site.page("Water", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Projects"],"self":["Water"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[3,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"img",0,{"src":[["photo"]],"alt":[["alt"]]},0,[]],1,[1,"div",0,0,0,[1,[3,["photos"],"p",[" ",[1,"button",{"type":"button"},{"aria-label":[["p","alt"]],"aria-pressed":[["p","on"]],"style":["padding: 0; border: 3px solid ",["p","line"],"; border-radius: 12px; overflow: hidden; background: #E6F0EC; cursor: pointer"]},{"click":["p","pick"]},[[1,"img",{"loading":"lazy","decoding":"async","alt":"","style":"width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block"},{"src":[["p","src"]]},null,[]]]]," "]],1]],1]],1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[7,[1,"a",0,{"href":[["give"]]},0,[1]],1]],3,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["costLink"]]},0,[1]],1]],1]],1]],1]],7]],1,[4,"Footer",{"self":["Water"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { i: 0 };
}
renderVals() {
const i = this.state.i;
const list = [
['tap.webp?v=fc89134feb4a63c7', 'متطوع يملأ وعاءً من صنبور وصلة جديدة'],
['water-connection.webp?v=1b48f2a086441676', 'متطوعان يلحمان ماسورة مياه'],
['hero-volunteer.webp?v=e732b853b8b7b849', 'متطوع بسترة متراحمون يمد ماسورة في الأرض'],
['weld.webp?v=ceeb25687ab0ec83', 'رجلان يلحمان مواسير مياه خضراء'],
['fitting.webp?v=d8ca4000730b63a7', 'تركيب ماسورة مياه على جدار بيت'],
['fayoum-line.webp?v=74680950bc72aae8', 'حفار يشق مسار خط مياه في شارع']
];
const photos = list.map(([id, alt], n) => ({ src: 'assets/img/' + id, alt: alt, on: n === i, line: n === i ? '#00574B' : 'transparent', pick: () => this.setState({ i: n }) }));
const costLink = 'https://wa.me/201050929665?text=' + encodeURIComponent('السلام عليكم، أريد معرفة تفاصيل تكلفة وصلة المياه.');
const give = DCLogic.give('وصلة مياه');
return { give: give, costLink: costLink, photos: photos, photo: photos[i].src, alt: photos[i].alt };
}
}
return Component;
});
Site.start("Water");
