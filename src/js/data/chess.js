/* Chess units: an idea card, then puzzles you think through */
const CHESS=[
 {t:"Count the escape squares",d:"Checkmate is check plus nowhere to go.",set:0,idea:["Checkmate is two things at once",["The king is in <b>check</b>, and it has <b>no safe square</b>.","So before you look for a move, look at the king. Count the squares it could escape to. Then find a check that leaves none."]]},
 {t:"Knights and bishops",d:"Checks that jump, and checks along diagonals.",set:1,idea:["A knight's check can't be blocked",["Knights jump, so nothing can get in the way. When the king is boxed in by its own pieces, look at your knights first.","A bishop sees only one color of square. Ask which color the king's escape squares are."]]},
 {t:"Busy boards",d:"More pieces means more to check.",set:2,idea:["List the checks, then test each one",["When the board is busy, don't hunt for a brilliant idea. List every check White has.","For each one ask: can the king step away, can the check be blocked, can the checking piece be taken?"]]},
 {t:"Mate in two",d:"Take a square away, then finish.",set:3,idea:["If no check works yet, ask what's in the way",["Find the escape square that's the problem. The first move often takes it away, or drives the king to a worse one.","Then Black replies, and mate in one is waiting."]]},
 {t:"Harder mate in two",d:"Same thinking, more pieces.",set:4,idea:["Count, then plan",["Count the checks, count the escapes, and look for the quiet move that leaves Black with only bad replies."]]}];

