import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'coin-merge', // 개발자센터에 등록한 앱 이름과 똑같이 맞춰 주세요
  brand: {
    displayName: '코인머지', // 화면에 보이는 한글 이름
  },
  webView: {},
  webBundleDir: 'dist',
});
