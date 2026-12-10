F=require('fs'),({MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env),f=F.readdirSync(I)+'',A=(F.readFileSync(I+'/'+f)+'').split('\n'),o=''
A.shift()
for(s of A)o+=s.replace(/(.)\1*/g,m=>m.length+m[0])+`
`
F.writeFileSync(O+'/'+f.slice(0,-2)+'out',o)
