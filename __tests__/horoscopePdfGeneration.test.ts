import {Downloadhtmlpdf} from '../Component/Dowloadpdf/sampledownloadpdf';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFetchBlob from 'rn-fetch-blob';
import axios from 'axios';
import {Alert} from 'react-native';

jest.mock('react-native-html-to-pdf', () => ({
  __esModule: true,
  default: {
    convert: jest.fn().mockResolvedValue({base64: 'pdf-base64'}),
  },
}));

jest.mock('react-native-fs', () => ({}));

jest.mock('rn-fetch-blob', () => ({
  __esModule: true,
  default: {
    fs: {
      dirs: {
        DownloadDir: '/downloads',
        DocumentDir: '/documents',
      },
      writeFile: jest.fn().mockResolvedValue(undefined),
    },
    android: {
      addCompleteDownload: jest.fn(),
    },
  },
}));

jest.mock('axios', () => ({
  __esModule: true,
  default: {post: jest.fn()},
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
}));

const horoscopeData = {
  jathaga_vibaram: {
    name: 'Test Horoscope',
    gender: 'ಹೆಣ್ಣು',
    laknam: 'ಲಗ್ನ',
    rasi: 'ಮೇಷ',
    patcham: 'ಶುಕ್ಲ',
    thithi: 'ತಿಥಿ',
    karanam: 'ಕರಣ',
    yogam: 'ಯೋಗ',
    birth_date: '01-01-2000',
    birth_time: '10:30 AM',
    birth_day: 'ಶನಿವಾರ',
    udhayathi_naligai: 'ಉದಯ',
    ayanamsam: 'ಅಯನಾಂಶ',
    birth_place: 'ಮೈಸೂರು',
    atcha_thirka_rekai: 'ಅಕ್ಷಾಂಶ',
    pothu_nera_thirutham: 'ಸಮಯ ತಿದ್ದುಪಡಿ',
    sun_rise: 'ಸೂರ್ಯೋದಯ',
    sunset: 'ಸೂರ್ಯಾಸ್ತ',
    yogi_natchathiram: 'ಯೋಗಿ ನಕ್ಷತ್ರ',
    yogi: 'ಯೋಗಿ',
    avayogi: 'ಅವಯೋಗಿ',
    avayogi_natchathiram: 'ಅವಯೋಗಿ ನಕ್ಷತ್ರ',
  },
  nirayana_spoodangal: Array.from({length: 11}, (_, index) => ({
    kirangal: `ಗ್ರಹ ${index}`,
    paagaiKalai: 'ಪಾಗೈ',
    natchathiram: 'ನಕ್ಷತ್ರ',
    patham: 'ಪಾದ',
    natchathira_athipathi: 'ಅಧಿಪತಿ',
    rasi: 'ರಾಶಿ',
    paagaiKalai1: 'ಕಾಲ',
    Nilai: 'ಸ್ಥಿತಿ',
  })),
  rasi_amsam_pavam: {
    rasi_position: Object.fromEntries(
      Array.from({length: 12}, (_, index) => [`r${index + 1}`, 'ರಾಶಿ']),
    ),
    amsam_position: Object.fromEntries(
      Array.from({length: 12}, (_, index) => [`a${index + 1}`, 'ಅಂಶ']),
    ),
  },
  udumaga_thasa: {
    puthi1: 'ಮಹಾದಶೆ ಪರೀಕ್ಷೆ',
    puthi_st_date1: 'ಆರಂಭ ದಿನ',
    puthi_ed_date9: 'ಅಂತ್ಯ ದಿನ',
  },
  Dhosangal: {
    sevvai_Dhoasm: 'ಅಂಗಾರಕ ವಿವರ',
    RakuKethuDhosam: 'ರಾಹು–ಕೇತು ವಿವರ',
  },
};

beforeEach(() => {
  jest.clearAllMocks();
});

test('creates a personalized PDF with the selected filename and saves it locally', async () => {
  const fileName = 'Horoscope_ಮೇಷ_2026-12-03.pdf';
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});

  await Downloadhtmlpdf(horoscopeData, 'ಅಕ್ಷರಗಳು', {
    fileName,
    uploadToServer: false,
    palangal: 'ನಕ್ಷತ್ರದ ಫಲ',
  });

  expect(RNHTMLtoPDF.convert).toHaveBeenCalledWith(
    expect.objectContaining({
      fileName: 'Horoscope_ಮೇಷ_2026-12-03',
      base64: true,
    }),
  );
  const [{html}] = (RNHTMLtoPDF.convert as jest.Mock).mock.calls[0];
  expect(html).toContain('Test Horoscope');
  expect(html).toContain('ಮಹಾದಶೆ ಪರೀಕ್ಷೆ');
  expect(html).toContain('ನಕ್ಷತ್ರದ ಫಲ');
  expect(html).toContain('ಅಕ್ಷರಗಳು');
  expect(html).toContain('ಅಂಗಾರಕ ವಿವರ');
  expect(html).toContain('https://client.shineastrology.in/assets/img/menu-icon/vinayagar.png');
  expect(RNFetchBlob.fs.writeFile).toHaveBeenCalledWith(
    `/documents/${fileName}`,
    'pdf-base64',
    'base64',
  );
  expect(Alert.alert).toHaveBeenCalledWith(
    'ಯಶಸ್ಸು',
    `PDF ಉಳಿಸಲಾಗಿದೆ: /documents/${fileName}`,
  );
  expect(RNFetchBlob.android.addCompleteDownload).not.toHaveBeenCalled();
  expect(axios.post).not.toHaveBeenCalled();
});
