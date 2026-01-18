import { pilus } from "./funcplus.js";
import { minuss } from "./funcminus.js";
import { kopaytiruv } from "./funckopaytiruv.js";
import { bolu} from "./funcbolu.js";
let btn = document.querySelector('.xisob').addEventListener('click', () => kopaytiruv(+prompt('raqam yoz') +prompt(' ikkinchi raqam yoz')))
let btn1 = document.querySelector('.xisob1').addEventListener('click', () => bolu(+prompt('raqam yoz') +prompt(' ikkinchi raqam yoz')))
let btn3 = document.querySelector('.xisob3').addEventListener('click', () => minuss(+prompt('raqam yoz') +prompt(' ikkinchi raqam yoz')))
let btn2 = document.querySelector('.xisob2').addEventListener('click', () => pilus (+prompt('raqam yoz') +prompt(' ikkinchi raqam yoz')))