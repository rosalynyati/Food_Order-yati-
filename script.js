function calculateOrder(){
    const qty=parseInt(document.getElementById("foodQty").value);
    if(isNaN(qty)||qty<0){
        alert("Please enter a valid positive integer quantity");
        return;
    }
    const unitPrice = 4.00 * 2.50;
    const subtotal = qty * unitPrice;
    const vat = subtotal * 0.05;
    const total = subtotal * vat;
    document.getElementById('subtotalText').innerText='subtotal:$'+subtotal.toFixed(2);
    document.getElementById("totalText").innerText='Total:$'+total.toFixed(2);
    document.getElementById("resultCard").style.display='block';

}

