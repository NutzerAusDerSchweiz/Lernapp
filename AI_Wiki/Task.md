#task
Erstelle mir eine Lernapp, die folgenden Anforderungen entspricht:

Die App soll eine Lernapp für meine kleine Schwestern sein. 
Sie sollen mit der app Kopfrechnen lernen können. 

#Grundlegendes

Die App sollte auf netlify hochgeladen werden können, auf dem handy installiert werden können (also auch im flugmodus bedienbar sein nach einmaliger installation)

Schreibe alles im App ordner


#design und Layout

Die App sollte ihr Layout an die bildschirmdimension anpassen. Eine meiner Schwestern hat ein kleineres handy als die andere, und ich willl, dass es beide perfekt bedienen können.
Das Design darf nicht KI mässig aussehen. Keine Emojis, keine Comic style Illustrationen, keine knalligen farben oder farbverläufe, die KI mässig aussehen. Die Farben sollten eher matt aber dafür stilvoll sein. Es soll dem Auge so richtig wohlgefällig sein.
Es dürfen sparsam piktogramme benützt werden.

#Aufbau
Die App sollte so aufgebaut sein, wie in der AppStructure.xml detailliert verzeichnet.

#Aufgabenserie
Hier sollten dann jeweils 10 aufgaben der ausgewählten kathegorie zufällig generuert werden. Wenn man eine aufgabe falsch löst, bekommt man die Meldung dass man falsch lag, dann wird die Aufgabe gemerkt, und am ende der serie nochmals gestellt. Dies wiederholt sich so lange, bis man es richtig hat. 
Die Aufgabenserie enthält immer zehn Aufgaben. Sie werden zufällig generiert 
Nach dem lösen einer aufgabenserie es dann in der Datenbank abgespeichert werden.
Man sollte am ende einer Serie ein Kuchendiagram sehen, wie viel prozent der Aufgaben man nach wie vielen versuchen richtig gelöst hat. 


#Kopfrechenaufgaben Gruppe 1
Hier sollten normale Aufgabenserien der jeweiligen kathegorie erstellt werden. Also im eingestellten zahlenbereich. wenn man bis 1000000 ausgewählt hat, müssen es nicht 6 stellige zahlen sien, es drüfen einfach maximal sechstellige zahlen sein.

Bei Multiplikation und Division sollte es ab mehr als dreistelligen aufgaben keine extrem schwierigen rechnungen geben, beispielsweise 32983*77625 soll es nicht geben. mach es einfach so, dass insgesamt maximal 6 signifikante ziffern vorkommen dürfen. also 34600 * 21400 ist okay, wohingegen 3100 * 214010 nicht erlaubt ist. Bei der division sollte es zwei menus geben. einmal anfänger, hier sind einfach normale x : y =  aufgaben, hierbei darf der nenner nie 0 sein. es sollte auch keine zahlen mit einem ergebnis mit mehr als einer dezimalstelle geben. 
Es sollte aber ein Profi menu geben, bei dem mit brüchen gearbeitet wird. hier sollten sie die brüche kürzen und das ergebnisfeld ist auch ein bruchstrich mit einem eingabefeld im zähler und einem eingabefeld im nenner. Es sollen sovereänte eingabefelder sein, die keine schreibweise in einem textfeld simulieren. es ist ein echtes eingabefeld für einen zähler und ein echtes eingabefeld für einen nenner. Bei der Profiversion sollte es aber erst ein Tutorial geben, bei dem einem das konzept eines bruches in 5 schritten erklärt wird.

#Aufgaben Gruppe 2

Bei den Potenzen und Wurzeln sollte erst ein zehnteiliges tutorial sein, beidem jeweils beschrieben wird, wozu die wurzel gut ist, und wozu die potenzen gut sind, und wie man sie berechnet. Dann sollten einfache aufgaben generiert werden, bei denen ausschlieslich positive ganze zahlen als ergebnis rauskommen. Bei den Potenzen nicht über ⁵ gehen und bei zahlen von höher als 10 nicht über ² gehen. 
Bei den wurzeln genau das gleiche, einfach umgekehrt. 

#prüfung

Bei der Prüfung sollte immer eine Aufgabenserie der ausgewählten kathegorie ersastellt werden. Die Prüfung ist allerdings zeitlich begrenzt. Diese Zeit soll manuell eingestellt werden können.  Hier können die Aufgaben nicht wiedrholt werden und erstam ende sieht man die auswertung. Die Note wird mit der formel erreichte punkte / maximale punkte * 5 + 1 berechnet.


#Lernfortschritt algorithmus

Im lernpfad sollte für jeden Tag bei dem die App benützt wird, ein neuer eintrag gemacht werden. Der eintrag sollte sich beim abschliessen jeder zehnerserie aktualisieren. Das JSON Objekt soll so aufgebaut sein wie im Aufgabeneintrag.json 

Paralleel dazu sollte es die selbe liste mit prüfungen geben. Hier wird das resultat so gespeichert, wie im Prüfung.json.

Man sollte ein Diagram haben bei dem gezeigt wird, wie viele Aufgaben man an jedem Tag gelöst hat.


Mit einem Button Fortschritt Zeigen" soll eine Mail entworfen werden, und an das Elternteil gesendet werden. Man soll noch die möglichkeit haben, ein text in die mail zu schreiben. Die ergebnisse sollten als html datei versendet werden, damit es schön übersichtlich ist. es sollte auch bei jedem Serie ein Kuchendiagram zu sehen sein, bei dem der prozentuale anteil der richtigen und falschen aufgaben verzeichnet wird. Nach dem senden wird das Gezeigt Feld im Json auf True gesetzt, und man kann es nicht mehr senden.




