// Component/Dowloadpdf/sampledownloadpdf.js
// c:\Users\user\MalayalamJathagamApp\Component\Dowloadpdf\sampledownloadpdf.js
// project/AwesomeProject/Component/Dowloadpdf/sampledownloadpdf.js
import {View, Text, Alert, ToastAndroid, Platform} from 'react-native';
import {useEffect,useState} from 'react';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Downloadhtmlpdf = async (
  horoscopedata,
  babyname,
  {
    save = true,
    fileName = 'KannadaJadagam.pdf',
    uploadToServer = true,
    palangal = '',
  } = {},
) => {
  if (
    !horoscopedata?.jathaga_vibaram ||
    !horoscopedata?.nirayana_spoodangal ||
    !horoscopedata?.rasi_amsam_pavam?.rasi_position ||
    !horoscopedata?.rasi_amsam_pavam?.amsam_position
  ) {
    throw new Error('ಜಾತಕದ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ; PDF ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
  }

  // console.log("horoscopedata",horoscopedata)
  // console.log("value",horoscopedata.jathaga_vibaram)
  // console.log("horoscopedata",horoscopedata)
  const Jathagar = horoscopedata.jathaga_vibaram;
  // console.log("thithi_suniyam",Jathagar.thithi_suniyam)
  const Nirayanam = horoscopedata.nirayana_spoodangal;
  const rasiKattam = horoscopedata.rasi_amsam_pavam.rasi_position;
  const AmsaKattam = horoscopedata.rasi_amsam_pavam.amsam_position;
  const escapeHtml = value =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  const dasha = horoscopedata.udumaga_thasa || {};
  const dashaRows = Array.from({length: 9}, (_, index) => {
    const period = index + 1;
    return {
      name: dasha[`puthi${period}`],
      start:
        dasha[period === 1 ? 'puthi_st_date1' : `puthi_st_date${period}1`],
      end:
        dasha[period === 1 ? 'puthi_ed_date9' : `puthi_ed_date${period}9`],
    };
  }).filter(row => row.name || row.start || row.end);
  const dashaRowsHtml = dashaRows.length
    ? dashaRows
        .map(
          row => `<tr>
            <td>${escapeHtml(row.name || '-')}</td>
            <td>${escapeHtml(row.start || '-')}</td>
            <td>${escapeHtml(row.end || '-')}</td>
          </tr>`,
        )
        .join('')
    : '<tr><td colspan="3">ವಿವರ ಲಭ್ಯವಿಲ್ಲ</td></tr>';
  const doshas = horoscopedata.Dhosangal || {};
  const supplementaryReportHtml = `<section class="onepage report-detail-page">
    <h2 class="report-detail-title">ಮಹಾದಶೆ</h2>
    <table class="report-detail-table">
      <thead><tr><th>ಮಹಾದಶೆ</th><th>ಆದಿ</th><th>ವರೆಗೆ</th></tr></thead>
      <tbody>${dashaRowsHtml}</tbody>
    </table>
    <h2 class="report-detail-title">ನಕ್ಷತ್ರದ ಅನುಸಾರವಾಗಿ ಹೆಸರಿನ ಮೊದಲ ಅಕ್ಷರಗಳು</h2>
    <p class="report-detail-text">${escapeHtml(palangal || 'ವಿವರ ಲಭ್ಯವಿಲ್ಲ')}</p>
    <p class="report-detail-text">ಶುಭ ಅಕ್ಷರಗಳು: ${escapeHtml(babyname || 'ವಿವರ ಲಭ್ಯವಿಲ್ಲ')}</p>
    <h2 class="report-detail-title">ದೋಷಗಳು</h2>
    <table class="report-detail-table">
      <tbody>
        <tr><th>ಅಂಗಾರಕ ದೋಷ</th><td>${escapeHtml(doshas.sevvai_Dhoasm || 'ವಿವರ ಲಭ್ಯವಿಲ್ಲ')}</td></tr>
        <tr><th>ರಾಹು–ಕೇತು ದೋಷ</th><td>${escapeHtml(doshas.RakuKethuDhosam || 'ವಿವರ ಲಭ್ಯವಿಲ್ಲ')}</td></tr>
      </tbody>
    </table>
  </section>`;
// const[Nameletters,setNameLetter]=useState('')
// console.log("Nameletters",Nameletters)
// useEffect(() => {
//   const data = {
//     natchitram: Jathagar.natchathiram,
//   };

//   const url =
//     'https://shineastrology.in/professional_api/public/api/Malayalam-Baby-Names';
//   axios.post(url, data).then(response => {
//     if (response.data.status) {
//       console.log('API Response:', response.data.data);
//       const splitData=response.data.data[0].tamil_names.split(':')[1]
//       setNameLetter(splitData);
//     } else {
//       console.error('error occured');
//     }
//   });
// }, []);

  const pdftohtml = `<!DOCTYPE html>
<html>
<head>
    <style>
        body{
            background: rgb(204,204,204);
            margin: 0;
            padding: 0;
        }
        .onepage{
     background:white;
     display:block;
     border:0.5px solid black;
     overflow: hidden;
     width: 21cm;
      height: 29.7cm;
    margin: 0 auto;
    /* page-break-inside: avoid; */

        }
.header{
    display: flex;
    /* page-break-inside: avoid; */
    justify-content: center;
    align-items: center;
}
.headersection2{
     width:100%;
     justify-content: center;
     align-items: center;
    text-align: center;

}
.headersection1 , .headersection3{
    width: 20%;
    height:20%
    
}
.header-1{
    border: 0.5px solid black;
    border-right: none;
    border-left: none;
    text-align: center;
    font-weight: bold;
    font-size: 13px;
}
.user-section {
      display: flex;
      border: 0.5px solid black;
      border-left: 0px;
      border-right: 0px;
      padding: 8px;
      page-break-inside: avoid;
      align-items: center;
    }
    .jathga-detail{
        font-size: 12px;
        font-weight: 600;
        padding: 3px;
    }
    .head_2{
        border: 0.5px solid black;
        border-left: none;
        border-right: none;
        text-align: center;
        font-weight: bold;
        font-size: 13px;
    }
    .Giragam-heading{
        font-size: 13px;
        font-weight: 600;
        padding: 0px;
        text-align: center;
    }
    .Giragam-subtext{
        font-size: 13px;
        font-weight: 500;
        padding: 0px;
        text-align: center;
        padding: 3px;
    }
    
    .Giragam-section {
      display: flex;
      border: 0.5px solid black;
      border-left: 0px;
      border-right: 0px;
      border-top: 0px;
      page-break-inside: avoid;
    }
    .Giragam-row {
      display: flex;
      width: 100%;
      padding: 5px;
    }
    .rasikattam {
      display: flex;
      padding: 5px;
      page-break-inside: avoid;
    }
    .rasikattam-1 {
      width: 50%;
    }
    .raasi-kattam-1 {
      width: 100%;
      position: relative;
      text-align: center;
      border-collapse: collapse;
    }
    .raasi-kattam-1 .rasi-birth-1 {
      border: 1px solid rgba(20, 20, 20, 0.8) !important;
      width: 60px;
      height: 60px;
      font-size: 10px;
      font-weight: 700;
      color: rgba(20, 20, 20, 0.8);
      padding-left: 5px;
      position: relative;
    }
    .raasi-kattam-1 .rasi-chart-1 {
      font-size: 15px;
      font-weight: 600;
      color: rgba(20, 20, 20, 0.8);
    }
    .laknam::after {
    content: '';
    width: 23px;
    border: 1px solid #ff9933;
    position: absolute;
    top: 7px;
    left: -4px;
    transform: rotate(136deg);
}

 .laknam::before {
    content: '';
    width: 35px;
    border: 1px solid #ff9933;
    position: absolute;
    top: 11px;
    left: -6px;
    transform: rotate(136deg);
}
    .cover-page {
      width: 21cm;
      height: 29.7cm;
      box-sizing: border-box;
      margin: 0 auto;
      padding: 1.15cm;
      background: #f5eedf;
      page-break-after: always;
      break-after: page;
    }
    .cover-card {
      position: relative;
      display: flex;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border: 1px solid #b89458;
      background: radial-gradient(circle at center, #fffaf0 0%, #f8f0df 64%, #eee0c4 100%);
      color: #173d32;
      text-align: center;
    }
    .cover-card::before {
      position: absolute;
      inset: 12px;
      border: 1px solid rgba(184, 148, 88, 0.62);
      content: '';
      pointer-events: none;
    }
    .cover-wheel {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 76%;
      height: auto;
      opacity: 0.18;
      transform: translate(-50%, -50%);
    }
    .cover-kicker,
    .cover-title,
    .cover-subtitle,
    .cover-footer {
      position: relative;
      z-index: 1;
    }
    .cover-kicker {
      margin: 0 0 24px;
      color: #8a6a37;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
    }
    .cover-title {
      margin: 0;
      padding: 12px 24px;
      background: rgba(255, 250, 240, 0.88);
      color: #173d32;
      font-family: 'Noto Serif Kannada', 'Noto Sans Kannada', serif;
      font-size: 42px;
      font-weight: 700;
      line-height: 1.5;
    }
    .cover-rule {
      width: 76px;
      height: 2px;
      margin: 20px 0 12px;
      background: #b89458;
    }
    .cover-subtitle {
      margin: 0;
      color: #6f5630;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
    }
    .cover-footer {
      position: absolute;
      right: 0;
      bottom: 42px;
      left: 0;
      color: #746748;
      font-size: 10px;
      letter-spacing: 2px;
    }
    .report-detail-page {
      height: auto;
      min-height: 29.7cm;
      overflow: visible;
      box-sizing: border-box;
      padding: 24px;
      page-break-before: always;
    }
    .report-detail-title {
      margin: 0 0 12px;
      color: #173d32;
      font-size: 18px;
    }
    .report-detail-table {
      width: 100%;
      margin-bottom: 20px;
      border-collapse: collapse;
    }
    .report-detail-table th,
    .report-detail-table td {
      padding: 8px;
      border: 1px solid #b89458;
      color: #17211d;
      font-size: 12px;
      text-align: left;
    }
    .report-detail-table thead {
      background: #f5eedf;
    }
    .report-detail-text {
      margin: 0 0 12px;
      color: #17211d;
      font-size: 13px;
      line-height: 1.5;
      white-space: pre-wrap;
    }
    @media print {
      body, .page {
        background: white;
        margin: 0;
        box-shadow: 0;
      }
    }
    </style>
</head>
<body>
    <section class="cover-page" size="A4">
      <div class="cover-card">
        <svg class="cover-wheel" viewBox="0 0 640 640" aria-hidden="true">
          <g fill="none" stroke="#9d783d" stroke-width="2">
            <circle cx="320" cy="320" r="278" />
            <circle cx="320" cy="320" r="248" />
            <circle cx="320" cy="320" r="205" />
            <circle cx="320" cy="320" r="164" />
            <path d="M320 42v42 M320 556v42 M42 320h42 M556 320h42" />
            <path d="M123 123l30 30 M487 487l30 30 M517 123l-30 30 M153 487l-30 30" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(15 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(30 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(45 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(60 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(75 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(90 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(105 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(120 320 320)" />
            <path d="M320 72v26 M320 542v26 M72 320h26 M542 320h26" transform="rotate(135 320 320)" />
          </g>
          <g fill="#9d783d">
            <path d="M320 175l8 17 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2z" />
            <circle cx="320" cy="78" r="5" />
            <circle cx="562" cy="320" r="5" />
            <circle cx="320" cy="562" r="5" />
            <circle cx="78" cy="320" r="5" />
          </g>
        </svg>
        <p class="cover-kicker">KANNADA JATAKA</p>
        <h1 class="cover-title">ಪೂರ್ಣ ಜಾತಕ</h1>
        <div class="cover-rule"></div>
        <p class="cover-subtitle">FULL HOROSCOPE</p>
        <p class="cover-footer">SHINE ASTROLOGY</p>
      </div>
    </section>
    <div class="onepage" size="A4">
    <div class="header">
    <div class="headersection1">
        <img src="https://client.shineastrology.in/assets/img/menu-icon/vinayagar.png" width="100"/>
    </div>
    <div class="headersection2">
        <img src="https://client.shineastrology.in/assets/img/menu-icon/pillayar_suli.png" width="15"
        alt="img">
        <h4>ವಿನಾಯಕ ದೇವರ ಆಶೀರ್ವಾದ</h4>
        <h3>Shine Astrology</h3>
       
    </div>
    <div class="headersection3">
        <img src="https://client.shineastrology.in/assets/img/menu-icon/murugar.png" width="100"/>
    </div>
</div>
<div class="header-1">
    <p>ಜನ್ಮಸೌಖ್ಯಗಳ ತಾಯಿಯಾಗಿ, ಕುಟುಂಬ ಸಂಪತ್ತಿನ ವೃದ್ಧಿಯಾಗಿಯಾಗಿ, ಸ್ಥಾನಮಾನವಿರುವ ಪೂರ್ವಜನ್ಮ ಪುಣ್ಯಗಳಂತಹ ಜನ್ಮವನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ.</p>
</div>


<div class="user-section">
    <table width="100%"  style="border-collapse: collapse;">
        <tr>
            <td width="45%">
                <table width="100%" style="border-collapse: collapse;">
                    <tr>
                        <td width="38%" class="jathga-detail"> ಹೆಸರು
  </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.name}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail">ಲಿಂಗ
</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%%">${Jathagar.gender}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail">ಲಗ್ನ
 </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.laknam}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail"> ಜನನ ಚಿಹ್ನೆ
</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.rasi}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail">ನಕ್ಷತ್ರ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Nirayanam[0].natchathiram}-${Nirayanam[0].patham}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail">ಪಕ್ಷ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.patcham}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail"> ತಿಥಿ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.thithi}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail">ಕರಣ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.karanam}</td>
                    </tr>
                    <tr>
                        <td width="38%" class="jathga-detail">ಯೋಗ 
                        </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.yogam}</td>
                    </tr>
                  

                </table>
            </td>
            <td width="45%">
                <table width="100%" style="border-collapse: collapse;">
                    <tr>
                        <td width="40%" class="jathga-detail">ಜನನ ತಾರೀಖು
 </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="56%">${Jathagar.birth_date}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail"> ಸಮಯ
 </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="56%">${Jathagar.birth_time}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail">ಶನಿವಾರ
  </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="56%">${Jathagar.birth_day}</td>
                    </tr>
                    
                    <tr>
                        <td width="40%" class="jathga-detail"> ಸೂರ್ಯೋದಯದ ಸಮಯ </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.udhayathi_naligai}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail">ಅಯನಾಂಶ   </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.ayanamsam}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail">  ಹುಟ್ಟಿದ ಸ್ಥಳ
</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.birth_place}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail"> ಅಕ್ಷಾಂಶ ರೇಖೆ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${Jathagar.atcha_thirka_rekai}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail">ಸಾಮಾನ್ಯ ಸಮಯ - ತಿದ್ದುಪಡಿ </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="56%">${Jathagar.pothu_nera_thirutham}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail">  ಸೂರ್ಯೋದಯ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="56%">${Jathagar.sun_rise}</td>
                    </tr>
                    <tr>
                        <td width="40%" class="jathga-detail">ಸೂರ್ಯಾಸ್ತ </td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="56%">${Jathagar.sunset}</td>
                    </tr>
                    
                    <tr>
                        <td width="40%" class="jathga-detail">ನಕ್ಷತ್ರ ಬರಹ</td>
                        <td width="2%" style="text-align: center;">:</td>
                        <td width="58%">${babyname}</td>
                    </tr>

                   
                </table>
            </td>
        </tr> 
    </table>
</div>
<div class="head_2">
    <p>ಯೋಗ ನಕ್ಷತ್ರ-  ${Jathagar.yogi_natchathiram} ,  ಯೋಗಿ- ${
    Jathagar.yogi
  } , ಅವಯೋಗಿ - ${Jathagar.avayogi} , ಅವಯೋಗ ನಕ್ಷತ್ರ - ${
    Jathagar.avayogi_natchathiram
  }  ಸೂಕ್ಷ್ಮ ನಿರಾಯಣ ಗ್ರಹ ಪಥ ಚಾರ, ಪವಿತ್ರ ಗಣಿತ </p>
</div>
<div/>

<div class="Giragam-section" style="padding: 5px;">
    <table width="100%" style="border-collapse: collapse;">
        <tr>
            <td  class="Giragam-heading"> ಗ್ರಹ</td>
            <td  class="Giragam-heading"> ಪಾಗ ಕಾಲ </td>
            <td  class="Giragam-heading"> ನಕ್ಷತ್ರ  </td>
            <td  class="Giragam-heading">  ಪಾದ </td>
            <td  class="Giragam-heading"> ನಕ್ಷತ್ರಾಧಿಪತಿ 
 </td>
            <td  class="Giragam-heading"> ರಾಶಿಚಿಹ್ನೆ
</td>
            <td  class="Giragam-heading"> ಪಾಗ ಕಾಲ  </td>
            <td  class="Giragam-heading">  ಸ್ಥಿತಿ  </td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[0].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[0].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[0].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[0].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[0].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[0].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[0].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[0].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[1].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[1].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[1].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[1].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[1].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[1].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[1].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[1].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[2].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[2].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[2].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[2].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[2].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[2].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[2].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[2].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[3].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[3].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[3].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[3].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[3].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[3].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[3].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[3].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[4].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[4].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[4].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[4].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[4].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[4].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[4].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[4].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[5].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[5].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[5].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[5].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[5].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[5].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[5].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[5].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[6].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[6].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[6].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[6].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[6].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[6].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[6].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[6].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[7].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[7].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[7].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[7].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[7].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[7].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[7].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[7].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[8].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[8].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[8].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[8].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[8].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[8].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[8].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[8].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[9].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[9].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[9].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[9].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[9].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[9].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[9].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[9].Nilai}</td>
        </tr>
        <tr>
            <td  class="Giragam-subtext">${Nirayanam[10].kirangal}</td>
            <td  class="Giragam-subtext">${Nirayanam[10].paagaiKalai}</td>
            <td  class="Giragam-subtext">${Nirayanam[10].natchathiram}</td>
            <td  class="Giragam-subtext">${Nirayanam[10].patham}</td>
            <td  class="Giragam-subtext">${
              Nirayanam[10].natchathira_athipathi
            }</td>
            <td  class="Giragam-subtext">${Nirayanam[10].rasi}</td>
            <td  class="Giragam-subtext">${Nirayanam[10].paagaiKalai1} </td>
            <td  class="Giragam-subtext">${Nirayanam[10].Nilai}</td>
        </tr>
    </table>
</div>
<div class="rasikattam">
    <div class="rasikattam-1">
       <div style="padding: 10px;">
           <table class="raasi-kattam-1">
               <tbody>
                   <tr>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r12.includes('ಲ') ? 'laknam' : ''
                       } ">
                           ${rasiKattam.r12}
                       </td>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r1.includes('ಲ') ? 'laknam' : ''
                       }">
                          ${rasiKattam.r1}
                       </td>
                       <td class="rasi-birth-1 ${
                         rasiKattam.r2.includes('ಲ') ? 'laknam' : ''
                       }">
                           ${rasiKattam.r2}
                       </td>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r3.includes('ಲ') ? 'laknam' : ''
                       } ">
                           ${rasiKattam.r3}
                       </td>
                   </tr>
                   <tr>
                       <td class="rasi-birth-1 ${
                         rasiKattam.r11.includes('ಲ') ? 'laknam' : ''
                       } ">
                           ${rasiKattam.r11}
                       </td>
                       <td class="rasi-birth-1 chart-birth-1 text-center" width="220" height="220"
                           colspan="2" rowspan="2">
                           <p class="rasi-chart-1">ರಾಶಿಚಿಹ್ನೆ
</p>
                       </td>
                       <td class="rasi-birth-1 ${
                         rasiKattam.r4.includes('ಲ') ? 'laknam' : ''
                       } ">
                           ${rasiKattam.r4}
                       </td>
                   </tr>
                   <tr>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r10.includes('ಲ') ? 'laknam' : ''
                       } " valign="middle">
                            ${rasiKattam.r10}
                       </td>
                       <td class="rasi-birth-1 ${
                         rasiKattam.r5.includes('ಲ') ? 'laknam' : ''
                       } " valign="middle">
                            ${rasiKattam.r5}
                       </td>
                   </tr>
                   <tr>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r9.includes('ಲ') ? 'laknam' : ''
                       } " valign="middle">
                           ${rasiKattam.r9}
                       </td>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r8.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                           ${rasiKattam.r8}
                       </td>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r7.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                           ${rasiKattam.r7}
                       </td>
                       <td class="rasi-birth-1  ${
                         rasiKattam.r6.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                           ${rasiKattam.r6}
                       </td>
                   </tr>
               </tbody>
           </table>
       </div>
      
    </div>
    <div class="rasikattam-1">
       <div style="padding: 10px;">
           <table class="raasi-kattam-1">
               <tbody>
                   <tr>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a12.includes('ಲ') ? 'laknam' : ''
                       } ">
                           ${AmsaKattam.a12}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a1.includes('ಲ') ? 'laknam' : ''
                       }">
                          ${AmsaKattam.a1}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a2.includes('ಲ') ? 'laknam' : ''
                       }">
                          ${AmsaKattam.a2}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a3.includes('ಲ') ? 'laknam' : ''
                       }">
                          ${AmsaKattam.a3}
                       </td>
                   </tr>
                   <tr>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a11.includes('ಲ') ? 'laknam' : ''
                       }">
                         ${AmsaKattam.a11}
                       </td>
                       <td class="rasi-birth-1 chart-birth-1 text-center" width="220" height="220"
                           colspan="2" rowspan="2">
                           <p class="rasi-chart-1">ವಿಶೇಷತೆ
</p>
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a4.includes('ಲ') ? 'laknam' : ''
                       }">
                            ${AmsaKattam.a4}
                       </td>
                   </tr>
                   <tr>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a10.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                            ${AmsaKattam.a10}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a5.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                            ${AmsaKattam.a5}
                       </td>
                   </tr>
                   <tr>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a9.includes('ಲ') ? 'laknam' : ''
                       } " valign="middle">
                            ${AmsaKattam.a9}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a8.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                           ${AmsaKattam.a8}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a7.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                            ${AmsaKattam.a7}
                       </td>
                       <td class="rasi-birth-1 ${
                         AmsaKattam.a6.includes('ಲ') ? 'laknam' : ''
                       }" valign="middle">
                            ${AmsaKattam.a6}
                       </td>
                   </tr>
               </tbody>
           </table>
       </div>
    </div>
  </div>
  ${supplementaryReportHtml}
</body>
</html>`;



try {
  const options = {
    html: pdftohtml,
    fileName: fileName.replace(/\.pdf$/i, ''),
    directory: 'Documents',
    base64: true,
    height: 842,
    width: 595,
  };

  const file = await RNHTMLtoPDF.convert(options);
  if (!file?.base64) {
    throw new Error('PDF generation returned no file data.');
  }

  if (save) {
    await savePdf(file.base64, {fileName, uploadToServer});
  }
  return file.base64;
} catch (error) {
  throw error;
}

};

const savePdf = async (
  base64,
  {fileName = 'KannadaJadagam.pdf', uploadToServer = true} = {},
) => {
try {
  const fileUri = Platform.OS === 'android'
    ? `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`
    : `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`; 
  await RNFetchBlob.fs.writeFile(fileUri, base64,'base64');

  if (Platform.OS === 'android') {
    RNFetchBlob.android.addCompleteDownload({
      title: fileName,
      description: `${fileName} ನಿಮ್ಮ Downloads ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.`,
      mime: 'application/pdf',  
      path: fileUri,
      showNotification: true,
    });
    if (uploadToServer) {
      PdftoServer(base64);
    }
    ToastAndroid.show('PDF ಡೌನ್‌ಲೋಡ್ ಪೂರ್ಣಗೊಂಡಿದೆ', ToastAndroid.SHORT);
  } else {
    Alert.alert('ಯಶಸ್ಸು', `PDF ಉಳಿಸಲಾಗಿದೆ: ${fileUri}`);
  }
} catch (error) {
  throw error;
}
};

const PdftoServer = async(base64)=>{
  console.log('i am here from pdftoserver')
  const customer_id = await AsyncStorage.getItem('customer_id');
  const user_id = await AsyncStorage.getItem('user_id');
  try{
    const response = await axios.post('https://shineastrology.in/tamiljathagam-API/public/api/save-kannada-jathagam-pdf',
      {
          user_id:user_id,
          customer_id:customer_id,
          filePath:base64,
      }
    )
   console.log('reposne data',response.data)
     if(response.data.status){
        const response = await axios.post(
            'https://shineastrology.in/professional_api/public/api/free-pdf-download-count',
            {
              lang: 'ka',
              cus_id: customer_id,
            }
          );

          if (response?.data?.status) {
            console.log('Successfully count updated');
          }
      Alert.alert(response.data.message)
      console.log('saved response is',response.data.message);
    }
  }catch(error){
      console.log('server pdf Api error',error)
  }
}

export const savePaidHoroscopePdf = async base64 => {
  if (!base64) {
    throw new Error('PDF ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ; ವರದಿಯನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
  }

  const [customerId, userId] = await Promise.all([
    AsyncStorage.getItem('customer_id'),
    AsyncStorage.getItem('user_id'),
  ]);
  if (!customerId || !userId) {
    throw new Error('ಗ್ರಾಹಕರ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ; PDF ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
  }

  const fileName = 'KannadaJadagam.pdf';
  const fileUri =
    Platform.OS === 'android'
      ? `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`
      : `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`;
  await RNFetchBlob.fs.writeFile(fileUri, base64, 'base64');

  if (Platform.OS === 'android') {
    RNFetchBlob.android.addCompleteDownload({
      title: fileName,
      description: `${fileName} ನಿಮ್ಮ Downloads ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.`,
      mime: 'application/pdf',
      path: fileUri,
      showNotification: true,
    });
  }

  const response = await axios.post(
    'https://shineastrology.in/tamiljathagam-API/public/api/save-kannada-jathagam-pdf',
    {
      user_id: userId,
      customer_id: customerId,
      filePath: base64,
    },
  );
  if (!response?.data?.status) {
    throw new Error(
      response?.data?.message || 'ಪಾವತಿಸಿದ PDF ವರದಿಯನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    );
  }

  if (Platform.OS === 'android') {
    ToastAndroid.show('PDF ಉಳಿಸಲಾಗಿದೆ', ToastAndroid.SHORT);
  } else {
    Alert.alert('ಯಶಸ್ಸು', `PDF ಉಳಿಸಲಾಗಿದೆ: ${fileUri}`);
  }
};


