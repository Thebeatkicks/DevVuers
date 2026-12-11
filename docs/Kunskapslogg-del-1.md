# Kunskapsloggen 
## Vecka 1 - Kursintro, Vue-grunder och ett ärvt system
### 1. Vad har varit mest intressant denna vecka, och varför?
Att äntligen få lära sig om Vue har varit kul. Jag såg många liknelser mellan React och Vue som gjorde inlärningen lättare. Däremot måste jag nog säga att React passar mig bättre på grund av dess flexibilitet och mindre strukturerade riktlinjer kring hur man exempelvis ska koda en fil.

### 2. Vad har varit svårt denna vecka?
Det var roligt att börja använda Vue men såklart är det fortfarande ett nytt ramverk. Det blev en liten en omställning kring hur scriptet och dess logik skulle implementeras, speciellt när det kom till v-if och v-else direktiven.

### 3. Vad hade jag gjort annorlunda?
Inget bortsett från att det finns en distinktiv skillnad mellan watch och watchEffect. Jag implementerade watchEffect i en av våra vyer, men det hade kunnat påverka sidan negativt i längden. watchEffect spårar automatiskt alla reaktiva värden den läser och körs om när något av dem ändras, medan watch bara reagerar på de värden jag uttryckligen anger. Det var ändå intressant att se att båda lösningarna fungerar.

## Vecka 2 - Routing, state och den första pipelinen

### 1. Vad har varit mest intressant denna vecka, och varför?
Jag tyckte att Pinia, VueRouter och CI utvecklingen var intressanta eftersom två av de är vitala delar av frontend navigeringen och CI är första steget mot automatisering och DevOps-arbetet. CI var klart intressantast eftersom veckans utveckling automatiserade exempelvis formaterings kontrollen, som annars hade tagit tid att behöva hantera själva pga våra olika kodstilar.

### 2. Vad har varit svårt denna vecka?
Att skriva ci.yaml i exakt rätt ordning och struktur för att den skulle fungera. Efter några försök under labben fungerade den tillslut.  

### 3. Vad hade jag gjort annorlunda?
Inte fastnat allt för  mycket på utvecklingen av Pinia. Min största svaghet är att jag ibland har svårt att hålla fokus när jag stöter på något intressant. Jag ville vidare utveckla Pinia storen och synka den med inloggnings tillståndet men det var ju inte veckans uppgift. 

## Vecka 3 - TypeScript genom stacken och kvalitetssäkring

### 1. Vad har varit mest intressant denna vecka, och varför?
Testpyramiden var klart det messt lärorika denna vecka. Tester är viktiga för att verkligen kontrollera att något fungerar som det ska eller att allt som ska vara med kommer med vid varje PR. 

### 2. Vad har varit svårt denna vecka?
Det som varit svårt var testerna. Inte alltid lätt att veta vad exakt man vill testa eller vilka delar som är viktigast att testa. Själv hade jag troligtvis haft tester för varje fil och funktion men det är absolut inte nödvändigt. Speciellt eftersom tester också tar tid. 

### 3. Vad hade jag gjort annorlunda?
Inget egentligen. Jag ska nog bara försöka lära mig mer om tester och tänka mer logiskt kring vad som är rimligt att testa och inte.

## Vecka 4 - NoSQL och containrar

### 1. Vad har varit mest intressant denna vecka, och varför?
Att ta reda på att de flesta större företag troligtvis använder flera olika databaser. Själv tyckte jag att vi skulle ha kvar allt i PostgreSQL, trots att NoSQL (MongoDB) var en bra lösning när det kom till att samla turer och mätpunkter i ett och samma dokument och minska antalet databasfrågor. Det är ändå en bra erfarenhet att ha inför framtiden att kunna hantera flera olika typer av databaser inom ett och samma projekt.

### 2. Vad har varit svårt denna vecka?
Jag skulle nog säga att det var svårt att välja vilka tabeller i databasen vi skulle migrera och hur de skulle vara uppsatta i NoSQL, speciellt eftersom jag inte riktigt tyckte att det var en nödvändig migrering.

### 3. Vad hade jag gjort annorlunda?
Om jag fick välja, och det inte var ett kunskapskrav att migrera delar av databasen, hade jag inte ändrat databasen. Jag hade valt att ha allt kvar i PostgreSQL-databasen. Bortsett från det, inget annat.

## Vecka 5 - GraphQL och images i pipelinen

### 1. Vad har varit mest intressant denna vecka, och varför?
Det var intressant att se på frontend ur denna aspekt – att det inte alltid bara handlar om UI och UX, utan också om hur väl kommunikationen mellan API:et och frontend fungerar.

### 2. Vad har varit svårt denna vecka?
Jag tyckte att images var lite svårt att förstå. Det kändes väldigt abstrakt och svårtolkat i början, men blev tydligare ju mer vi arbetade med det.

### 3. Vad hade jag gjort annorlunda?
Jag hade nog inte gjort något annorlunda. Jag tog det som det kom och försökte bara förstå, vilket var rätt val här.

## Vecka 6 - GraphQL i klienten och integrationstester

### 1. Vad har varit mest intressant denna vecka, och varför?
Vad DataLoader är och hur den fungerar. Det var intressant att få se vilken stor skillnad den gjorde i testerna.

### 2. Vad har varit svårt denna vecka?
Att skriva testerna. Jag behöver nog träna lite mer på det.

### 3. Vad hade jag gjort annorlunda?
Inget.

## Vecka 7 - Hosting och moln

### 1. Vad har varit mest intressant denna vecka, och varför?
Det som var intressantast var att förstå sig på vad molntjänster erbjuder och hur de kan vara gynnsamma i större projekt på olika sätt.

### 2. Vad har varit svårt denna vecka?
Svårast var nog labben: att försöka förstå hur allt hängde ihop och hur man skulle driftsätta projektet till Azure Container Apps var inte lätt, men vi fick det att fungera till slut. Dessutom var det svårt att förstå de olika molntjänsterna och deras syften.

### 3. Vad hade jag gjort annorlunda?
Jag hade nog velat testa att göra labben och genomföra sammankopplingen själv, bara för att få den erfarenheten. När vi gjorde labben tittade jag på och hjälpte till snarare än att koda själv.

## Vecka 8 - Serverless

### 1. Vad har varit mest intressant denna vecka, och varför?
Att få arbeta med FaaS, eftersom det var kul att testa något nytt. Veckans labb var inte heller särskilt svår, utan både intressant och rolig.

### 2. Vad har varit svårt denna vecka?
Inget.

### 3. Vad hade jag gjort annorlunda?
Om vi hade fått chansen hade jag nog valt en annan molnleverantör för vår funktion, kanske AWS Lambda, för att se hur den driftsättningen hade sett ut.

## Vecka 9 - OWASP topp 10 i vår egen stack

### 1. Vad har varit mest intressant denna vecka, och varför?
Egentligen allt. Jag har velat sätta mig in i säkerhetsaspekterna kring utveckling och detta var väldigt lärorikt. Om jag måste välja en sak hade det varit det vi lärde oss om ZAP, eftersom det är ett så praktiskt verktyg.

### 2. Vad har varit svårt denna vecka?
Inget.

### 3. Vad hade jag gjort annorlunda?
Jag önskar att jag hade hunnit göra mer egen research för att fördjupa mig ytterligare.
