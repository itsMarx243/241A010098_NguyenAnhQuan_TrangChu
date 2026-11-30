// Dịch một tập con của Java (các phương thức tĩnh) sang JavaScript để chấm trên trình duyệt
function j2js(src){
  let s=src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm,'');
  if(/class\s+\w+\s*\{/.test(s)){s=s.replace(/(public\s+)?class\s+\w+\s*\{/,'').replace(/\}\s*$/,'');}
  s=s.replace(/\b(public|private|protected|static|final)\s+/g,'');
  s=s.replace(/for\s*\(\s*[\w<>\[\]]+\s+(\w+)\s*:\s*/g,'for (let $1 of ');
  s=s.replace(/\b(?:int|long|double|float|boolean|String|char|void)(?:\[\])?\s+(\w+)\s*\(([^)]*)\)\s*\{/g,
    (m,n,p)=>'function '+n+'('+p.replace(/(?:final\s+)?[\w<>]+(?:\[\])*\s+(\w+)/g,'$1')+'){');
  s=s.replace(/\((?:int|long)\)\s*(\w+(?:\.\w+)*(?:\([^()]*\))?|\([^()]*\))/g,'Math.trunc($1)');
  s=s.replace(/\((?:double|float)\)\s*/g,'');
  s=s.replace(/new\s+\w+\s*\[\s*\]\s*\{([^}]*)\}/g,'[$1]');
  s=s.replace(/new\s+\w+\s*\[\s*([^\]]+)\]/g,'new Array($1).fill(0)');
  s=s.replace(/\b(?:int|long|double|float|boolean|String|char|short|byte|var)(?:\[\])*\s+(\w+)\s*(?==|;|,)/g,'let $1');
  s=s.replace(/=\s*\{([^{}]*)\}\s*;/g,'= [$1];');
  s=s.replace(/\.length\(\)/g,'.length').replace(/\.toCharArray\(\)/g,'.split("")');
  s=s.replace(/(\w+)\.equals\(([^)]*)\)/g,'($1 === $2)');
  s=s.replace(/System\.out\.print(?:ln)?\(/g,'__out(');
  s=s.replace(/Integer\.parseInt\(/g,'parseInt(').replace(/Double\.parseDouble\(/g,'parseFloat(');
  s=s.replace(/String\.valueOf\(/g,'String(').replace(/Integer\.MAX_VALUE/g,'2147483647').replace(/Integer\.MIN_VALUE/g,'-2147483648');
  s=s.replace(/Character\.isDigit\(/g,'/\\d/.test(').replace(/Character\.isLetter\(/g,'/[A-Za-z]/.test(');
  return s;
}
if(typeof module!=='undefined')module.exports=j2js;
