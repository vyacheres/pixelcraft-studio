export function getCategories(list) {
    var res = [];
    for (var i = 0; i < list.length; i++) {
        var c = list[i].category;
        if (!c)
            continue;
        var est = false;
        for (var j = 0; j < res.length; j++) {
            if (res[j] == c) {
                est = true;
                break;
            }
        }
        if (!est)
            res.push(c);
    }
    return res;
}
export function filterByCategory(list, cat) {
    if (cat == "all") {
        return list.slice(0);
    }
    return list.filter(function (row) {
        return row.category == cat;
    });
}
