function giaiPhuongTrinh() {
    let strA = document.getElementById("heSoA").value;
    let strB = document.getElementById("heSoB").value;
    let strC = document.getElementById("heSoC").value;

    if (strA === "" || strB === "" || strC === "") {
        alert("Vui lòng nhập đầy đủ cả 3 hệ số a, b, c!");
        return;
    }

    let a = Number(strA);
    let b = Number(strB);
    let c = Number(strC);
    let ketQua = "";

    if (a === 0) {
        if (b === 0) {
            if (c === 0) {
                ketQua = "Phương trình có vô số nghiệm.";
            } else {
                ketQua = "Phương trình vô nghiệm.";
            }
        } else {
            let x = -c / b;
            ketQua = "Vì a = 0 nên đây là phương trình bậc nhất.<br>Nghiệm duy nhất: <b>x = " + Number(x.toFixed(4)) + "</b>";
        }
    } else {
        let delta = b * b - 4 * a * c;
        ketQua += "Delta (Δ) = " + Number(delta.toFixed(4)) + "<br>";

        if (delta < 0) {
            ketQua += "Vì Δ < 0 nên <b>phương trình vô nghiệm</b>.";
        } else if (delta === 0) {
            let x = -b / (2 * a);
            ketQua += "Vì Δ = 0 nên phương trình có nghiệm kép:<br><b>x₁ = x₂ = " + Number(x.toFixed(4)) + "</b>";
        } else {
            let x1 = (-b + Math.sqrt(delta)) / (2 * a);
            let x2 = (-b - Math.sqrt(delta)) / (2 * a);
            ketQua += "Vì Δ > 0 nên phương trình có 2 nghiệm phân biệt:<br>" +
                      "<b>x₁ = " + Number(x1.toFixed(4)) + "</b><br>" +
                      "<b>x₂ = " + Number(x2.toFixed(4)) + "</b>";
        }
    }

    document.getElementById("noiDungKetQua").innerHTML = ketQua;
    document.getElementById("khungKetQua").style.display = "block";
}

function lamMoi() {
    document.getElementById("heSoA").value = "";
    document.getElementById("heSoB").value = "";
    document.getElementById("heSoC").value = "";
    document.getElementById("khungKetQua").style.display = "none";
}