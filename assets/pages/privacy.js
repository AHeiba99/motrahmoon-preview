Site.page("Privacy", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Contact"],"self":["Privacy"]}],1,[1,"main",0,0,0,[11,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[9,[1,"div",0,0,0,[1,[1,"a",0,{"href":[["deleteLink"]]},0,[1]],1,[1,"a",0,{"href":[["mailLink"]]},0,[1]],1]],1]],3]],1]],1]],1,[4,"Footer",{"self":["Privacy"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
renderVals() {
const text = 'السلام عليكم، أريد حذف بيانات أو صورة تخصني.\nما أريد حذفه: \nالرابط إن وُجد: ';
return {
deleteLink: 'https://wa.me/201050929665?text=' + encodeURIComponent(text),
mailLink: 'mailto:motrahmoon@gmail.com?subject=' + encodeURIComponent('طلب حذف') + '&body=' + encodeURIComponent(text)
};
}
}
return Component;
});
Site.start("Privacy");
