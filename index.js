// // def import
// // const sum = require('./math');
// // console.log('sum(3, 4)', sum(3, 4));

// // named import
// // const { sum, mult } = require('./math');
// // console.log('Math.sum', sum(1, 2));
// // console.log('Math.sum', mult(2, 2));

// const os = require('os');
// const fs = require('fs');

// console.log('os.platform()', os.platform());

// const fileText = fs.readFileSync('./math.js', { encoding: 'utf-8' });

// console.log('fileText', fileText);

// fs.readFile('./math.js', { encoding: 'utf-8' }, (err, data) => {
//   if (err) {
//     console.log('err', err);
//   } else {
//     console.log('data', data);
//   }
// });

// fs.readdir('.', (err, data) => {
//   if (err) {
//     console.log('err', err);
//   } else {
//     data
//       .filter(f => /^.*\.js$/.test(f))
//       .forEach(f => {
//         fs.readFile(`./${f}`, 'utf-8', (err, data) => {
//           if (err) {
//             console.log('err', err);
//           } else {
//             console.log(`Файл: ${f}\n`, data);
//           }
//         });
//       });
//   }
// });

// try {
//   const files = fs.readdirSync('.');
//   console.log('Files in directory:');
//   files
//     .filter(f => /^.*\.js$/.test(f))
//     .forEach(f => {
//       try {
//         const data = fs.readFileSync(f, { encoding: 'utf-8' });
//         console.log('Data from file:', f);
//         console.log(data);
//       } catch (err) {
//         console.log('Error reading file:', f, err);
//       }
//     });
// } catch (err) {
//   console.log('Error reading directory:', err);
// }
// //
// console.log('__filename :>> ', __filename);
// console.log('__dirname :>> ', __dirname);
// console.log('process :>> ', process.env);

const fs = require('fs/promises');

async function readJsFiles () {
  try {
    const files = await fs.readdir('.');
    const resultFiles = files.filter(f => /^.*\.js$/.test(f));
    for (const f of resultFiles) {
      try {
        const data = await fs.readFile(f, { encoding: 'utf-8' });
        console.log('f', f);
        console.log('data', data);
      } catch (err) {
        console.log('Error reading file:', f, err);
      }
    }
  } catch (err) {
    console.log('Error reading directory:', err);
  }
}
readJsFiles();
