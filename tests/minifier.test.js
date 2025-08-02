import { minifyCSS,minifyHTML } from "../js/minifier.js";

function assertEqual(actual, expected, message) {
  if (actual === expected) {
    console.log('✅', message);
  } else {
    console.error('❌', message, '\nExpected:', expected, '\nGot:', actual);
  }
}

const cssInput = '/*comment*/ body { color: red; }';
const cssResult = minifyCSS(cssInput);
assertEqual(cssResult.minifySource, 'body{color:red}', 'CSS Minification should remove comments and spaces');

const htmlInput = '<!--comment--><div>  <p>Hello</p> </div>';
const htmlResult = minifyHTML(htmlInput);
assertEqual(htmlResult.minifySource, '<div><p>Hello</p></div>', 'HTML Minification should remove comments and space between tags');
