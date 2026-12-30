export const RELEASE_INFO = {
  appName: 'Niteni',
  domain: 'niteni.tinulung.id',
  ecosystemName: 'Tinulung',
  ecosystemUrl: 'https://tinulung.id',
  releaseUrl: 'https://github.com/KholifAl/niteni-releases',
  releaseHostLabel: 'GitHub Releases',
  fileName: 'Niteni-android.apk',
  minAndroid: 'Android 8.0+',
  updatedAt: 'Desember 2026',
  /**
   * Jika nanti ada tautan unduh langsung ke file .apk, tempelkan di sini.
   * Selama bernilai `null`, tombol Download APK akan mengarah ke `releaseUrl` di GitHub.
   */
  apkUrl: null as string | null,
};

export const SUPPORT_INFO = {
  title: 'Patungan Server & Traktir Cilok',
  merchantName: 'Digital Creativa-Jog',
  nmid: 'ID1026473991986',
  tinulungUrl: 'https://tinulung.id',
  /**
   * Base static EMVCo QRIS payload (Digital Creativa-Jog).
   * Dynamic QRIS with amount (tag 54) and CRC16 (tag 63) is generated automatically.
   */
  qrisStaticPayload:
    '00020101021126610014COM.GO-JEK.WWW01189360091431792577940210G1792577940303UMI51440014ID.CO.QRIS.WWW0215ID10264739919860303UMI5204899953033605802ID5920Digital Creativa-Jog6012GUNUNG KIDUL61055588162070703A0163043188',
  minAmount: 1000,
  maxAmount: 5000000,
  presets: [1000, 2000, 5000, 10000],
};

export const CONTACT_INFO = {
  email: 'support@tinulung.id',
  managerName: 'Tim Tinulung',
  updatedLegalDate: 'Desember 2026',
  categories: [
    'Pertanyaan Umum',
    'Laporan Kendala / Bug',
    'Saran Fitur Baru',
    'Privasi & Legal',
    'Kolaborasi',
  ],
};
