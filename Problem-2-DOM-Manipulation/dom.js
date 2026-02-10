// getElementById
document.getElementById("changeTextBtn").onclick = function () {
    document.getElementById("mainHeading").innerHTML =
        "Text Changed Using innerHTML";
};

// getElementsByClassName
document.getElementById("changeStyleBtn").onclick = function () {
    let para = document.getElementsByClassName("text");
    para[0].style.color = "red";
    para[1].style.color = "blue";
    para[1].style.position = "relative";
    para[1].style.left = "20px";
};

// Change image source
document.getElementById("changeImageBtn").onclick = function () {
    document.getElementById("myImage").src =
        "https://via.placeholder.com/150/0000FF";
};

// Add text node
let addedNode;
document.getElementById("addNodeBtn").onclick = function () {
    let newText = document.createTextNode(" — New Text Node Added");
    document.getElementById("mainHeading").appendChild(newText);
    addedNode = newText;
};

// Delete node
document.getElementById("deleteNodeBtn").onclick = function () {
    if (addedNode) {
        document.getElementById("mainHeading").removeChild(addedNode);
        addedNode = null;
    }
};

// ---------- jQuery Operations ----------

$(document).ready(function () {

    // Change button text
    $("#changeTextBtn").click(function () {
        $(this).text("Text Changed (jQuery)");
    });

    // Set background image using jQuery
    $("body").css("background-image", "url('https://via.placeholder.com/800')");

    // Access form data using jQuery
    $("#getDataBtn").click(function () {
        let name = $("#name").val();
        let email = $("#email").val();

        $("#output").html("Name: " + name + "<br>Email: " + email);
    });

    // Add attribute using jQuery
    $("#myImage").attr("title", "Image added using jQuery");
});
