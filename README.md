# 糸通し — Play Store 公開プロジェクト

ガラケー名作「糸通し」の再現ゲーム。PWA化済み。ここは GitHub Pages のホスティング用リポジトリ（`kiiroibutabokulove-ui.github.io`）。

- ゲームURL: https://kiiroibutabokulove-ui.github.io/itotooshi/
- プライバシーポリシー: https://kiiroibutabokulove-ui.github.io/itotooshi/privacy.html

## Play Store 公開までのチェックリスト

### Claude側（済／随時）
- [x] ゲーム本体（2モード・理不尽配置なし検証済み）
- [x] PWA化（manifest / service worker / アイコン192・512）
- [x] プライバシーポリシーページ
- [x] GitHub Pagesにデプロイ
- [ ] PWABuilderでAndroidパッケージ（.aab）生成 ※Play Console登録後
- [ ] `.well-known/assetlinks.json` 設置（.aab生成時に出るフィンガープリントを反映）

### Hotaruさん側（本人にしかできない）
- [ ] **Google Play Console 開発者登録**: https://play.google.com/console/signup
      個人アカウント・登録料 $25（カード払い）・本人確認書類（運転免許証など）
- [ ] 登録完了したらClaudeに一声（→ .aab生成・ストア掲載情報の準備に進む）
- [ ] **テスター12人以上を集める**（家族・友達・ペラーダ保護者などのGmailアドレス）
      クローズドテストを14日間継続 → 製品版申請が解禁される
- [ ] ストア掲載の連絡先メールアドレスを決める

### ストア掲載に必要な素材（Claudeが作る）
- [ ] アプリ名・短い説明・詳しい説明文
- [ ] スクリーンショット（スマホ縦 2枚以上）
- [ ] フィーチャーグラフィック（1024x500）

## 技術メモ
- 方式: TWA（Trusted Web Activity）。PWABuilder https://www.pwabuilder.com/ でURL入力→Androidパッケージ生成
- assetlinks.json はこのリポジトリのルート `.well-known/` に置く（オリジンルート必須）
- ローカルにJavaが無いため Bubblewrap ではなく PWABuilder を使う
