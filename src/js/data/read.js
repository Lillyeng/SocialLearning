/* Reading music units: find an anchor note, then count */
const READ=[
 {t:"Find G",d:"The treble clef points at a note for you.",m:0,idea:["The treble clef curls around G",["The treble clef is also called the G clef. Its curl wraps around the <b>second line from the bottom</b>. That line is <b>G</b>.","Every other note is just counting from G: one step up is A, one step down is F."]]},
 {t:"Lines skip a letter",d:"Line to line jumps over one note.",m:1,idea:["From line to line, skip a letter",["Lines and spaces take turns. So going from one line to the next line up skips a letter: <b>G → B → D → F</b>. Going down: G → <b>E</b>."]]},
 {t:"The spaces",d:"Spaces sit between, one step from a line.",m:2,idea:["A space is one step from a line",["The space just above the G line is <b>A</b>. Find the nearest line you know, then step up or down one."]]},
 {t:"The whole treble staff",d:"Count from G, up or down.",m:3,idea:["Every note is a count from G",["Find the G line. Is the note above or below it? Count the steps: line, space, line, space… one letter per step."]]},
 {t:"Bass clef: find F",d:"The bass clef points at F.",m:4,idea:["The bass clef's two dots surround F",["The bass clef is also called the F clef. Its two dots sit either side of the <b>fourth line from the bottom</b>. That line is <b>F</b>.","Count from F just like you counted from G."]]},
 {t:"Beyond the staff",d:"Ledger lines carry the count further.",m:5,idea:["Ledger lines keep the count going",["Notes can sit above or below the staff on short <b>ledger lines</b>. Nothing changes: keep counting steps.","Middle C sits on one ledger line just below the treble staff, and just above the bass staff."]]},
 {t:"Sharps and flats",d:"Same letter, one half step up or down.",m:6,idea:["The sign changes the note, not the letter",["Read the letter first, by counting as usual. Then a <b>♯</b> raises it a half step and a <b>♭</b> lowers it: B with a ♭ is B♭."]]}];

