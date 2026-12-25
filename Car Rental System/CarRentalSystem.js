const readline = require("readline");

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const prices = {
  Smallcar: 45,
  Sedan:60,
  SUV:85,
  Luxury:120,
  Van:100,
  GPSNavigation: 10,
  ChildSeat: 8,
  Insurance: 15,
}

console.log("welcome to CityDrive car Rental!");

r1.question("How many Small Cars?",function(smallQty){
  smallQty = Number(smallQty);
  r1.question("How many Sedans?",function(sedanQty){
    sedanQty = Number(sedanQty);
    r1.question("How many SUVs?",function(suvQty){
      suvQty = Number(suvQty);
      r1.question("How many Luxury Cars?",function(luxuryQty){
        luxuryQty = Number(luxuryQty);
        r1.question("How many Vans?",function(vanQty){
          vanQty = Number(vanQty);
          r1.question("How many days do you want to rent?",function(days){
            days = Number(days);
            r1.question("Do you want GPS Navigation? (1=Yes, 0=No):",function(gpsYN){
              gpsYN = Number(gpsYN);
              r1.question("Do you want Child Seat? (1=Yes, 0=No): ",function(childseatYN){
                childseatYN = Number(childseatYN);
                r1.question("Do you want Insurance? (1=Yes, 0=No): ",function(insuranceYN){
                  insuranceYN = Number(insuranceYN);

                  const smallTotal = smallQty * prices.Smallcar * days;
                  const sedanTotal = sedanQty * prices.Sedan * days;
                  const suvTotal = suvQty * prices.SUV * days;
                  const luxuryTotal = luxuryQty * prices.Luxury * days;
                  const VanTotal = vanQty * prices.Van * days;
                  const vehicleTotal = smallTotal + sedanTotal + suvTotal + luxuryTotal + VanTotal;

                  let ServiceTotal = 0;
                  if (gpsYN == 1) ServiceTotal+=prices.GPSNavigation;
                  if (childseatYN == 1) ServiceTotal+=prices.ChildSeat;
                  if (insuranceYN == 1) ServiceTotal+=prices.Insurance;

                  let discount = 0;
                  if (vehicleTotal >=300) discount = 30;
                  const finalAmount = vehicleTotal + ServiceTotal - discount;

                  console.log("\n==== CITYDRIVE RENTAL ====");
                  console.log(`Small Cars: ${smallQty} x $${prices.Smallcar} x ${days}days = $${smallTotal}`);
                  console.log(`Sedans: ${sedanQty} x $${prices.Sedan} x ${days}days = $${sedanTotal}`);
                  console.log(`SUVs: ${suvQty} x $${prices.SUV} x ${days}days = $${suvTotal}`);
                  console.log(`Luxury Cars: ${luxuryQty} x $${prices.Luxury} x ${days}days = $${luxuryTotal}`);
                  console.log(`Vans: ${vanQty} x $${prices.Van} x ${days}days = $${VanTotal}`);
                  console.log(`Vehicle Total: $${vehicleTotal}`);
                  console.log(`Additional Services: $${ServiceTotal}`);
                  console.log(`Discount: $${discount}`);
                  console.log(`Final Amount: $${finalAmount}`);

                  function askPayment(){
                    r1.question("Enter payment amount: $", function(paymentStr){
                      const payment = Number(paymentStr);
                      if (payment < finalAmount) {
                        console.log("Payment is insufficient. Please pay more.");
                        askPayment();
                      } else {
                        const change = payment - finalAmount;
                        console.log(`Payment received: $${payment}`);
                        console.log(`Change: $${change}`);
                        console.log("Thank you for choosing CityDrive!");
                        r1.close();
                      }
                    });
                  }
                  askPayment();
                });
              });
            });
          });
        });
      });
    });
  });
});
