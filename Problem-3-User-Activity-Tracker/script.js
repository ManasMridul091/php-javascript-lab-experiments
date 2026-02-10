function getCookie(name) {
    let cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        let parts = cookies[i].split("=");
        if (parts[0] === name) {
            return parts[1];
        }
    }
    return "";
}

window.onload = function () {
    let lastPage = getCookie("lastPage");
    let visitTime = decodeURIComponent(getCookie("visitTime"));

    if (lastPage && visitTime) {
        document.getElementById("activity").innerHTML =
            "Last Visited Page: <b>" + lastPage + "</b><br>" +
            "Visit Time: <b>" + visitTime + "</b>";
    } else {
        document.getElementById("activity").innerHTML =
            "No previous activity found.";
    }
};
