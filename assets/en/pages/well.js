Site.page("Well", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Projects"],"self":["Well"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[3,[1,"div",0,0,0,[3,[1,"a",0,{"href":[["give"]]},0,[1]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[1,[3,["wells"],"w",[" ",[1,"a",{"style":"display: block; min-width: 0; border-top: 2px solid #00574B; padding-top: 14px; text-decoration: none; color: #12332D"},{"href":[["w","url"]]},null,[[1,"span",{"style":"display: block; font-weight: 600"},null,null,["Well"]],[1,"span",{"style":"display: flex; align-items: center; justify-content: space-between; gap: 8px"},null,null,[[1,"span",{"style":"font-size: clamp(48px, 5vw, 64px); line-height: 1.3; font-weight: 700; color: #00574B"},null,null,[[0,[["w","no"]]]]],[1,"svg",{"aria-hidden":"true","width":"40","height":"40","viewBox":"0 0 48 48","style":"flex: none"},null,null,[[1,"circle",{"cx":"24","cy":"24","r":"24","fill":"#FFFFFF"},null,null,[]],[1,"path",{"d":"M19 15l15 9-15 9z","fill":"#00574B"},null,null,[]]]]]],[1,"span",{"style":"display: block; font-size: 15px; color: #35564F"},null,null,[[0,["Posted on ",["w","date"]]]]]]]," "]],1]],3]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[7,[1,"a",0,{"href":[["give"]]},0,[1]],1]],3,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["costLink"]]},0,[1]],1]],1]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[[1,"img",0,{"src":[["photo"]],"alt":[["alt"]],"style":["width: ",["size"],"; height: 100%; object-fit: cover; object-position: ",["pos"],"; display: block"]},0,[]]]],1,[1,"div",0,0,0,[1,[3,["photos"],"p",[" ",[1,"button",{"type":"button"},{"aria-label":[["p","alt"]],"aria-pressed":[["p","on"]],"style":["padding: 0; border: 3px solid ",["p","line"],"; border-radius: 12px; overflow: hidden; background: #E6F0EC; cursor: pointer"]},{"click":["p","pick"]},[[1,"img",{"loading":"lazy","decoding":"async","alt":"","style":"width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block"},{"src":[["p","src"]]},null,[]]]]," "]],3]],1]],1]],1]],7]],1,[4,"Footer",{"self":["Well"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { i: 0 };
}
renderVals() {
const i = this.state.i;
const list = [
['hero-well.webp?v=5c35d0414a3cfefc', 'Two workers fitting a hand pump to a well', '50% 40%', '100%'],
['well-pipe.webp?v=d46133c3f12d6cda', 'Workers lowering a well pipe into the ground', '50% 50%', '100%']
];
const photos = list.map(([id, alt, pos, size], n) => ({ src: '../assets/img/' + id, alt: alt, pos: pos, size: size, on: n === i, line: n === i ? '#00574B' : 'transparent', pick: () => this.setState({ i: n }) }));
const costLink = 'https://wa.me/201050929665?text=' + encodeURIComponent('Hello Motrahmoon. I would like to know the details of what a water well costs.');
const give = DCLogic.give('Water well');
const wells = [
{ no: '23', url: 'https://www.youtube.com/shorts/ZsM9WyoeOS8', date: '24 February 2026' },
{ no: '20', url: 'https://www.youtube.com/shorts/yCIIz_0T9_4', date: '20 February 2026' },
{ no: '13', url: 'https://www.youtube.com/shorts/KXi4JyaMYpg', date: '14 November 2024' },
{ no: '11', url: 'https://www.youtube.com/watch?v=ufkxfEf-4sE', date: '15 September 2024' },
{ no: '10', url: 'https://www.youtube.com/watch?v=_cVa6Hl1kHo', date: '11 September 2024' },
{ no: '2', url: 'https://www.youtube.com/watch?v=rTOkNbzQ3sQ', date: '19 July 2024' }
];
return { photos: photos, photo: photos[i].src, alt: photos[i].alt, pos: photos[i].pos, size: photos[i].size, give: give, costLink: costLink, wells: wells };
}
}
return Component;
});
Site.start("Well");
