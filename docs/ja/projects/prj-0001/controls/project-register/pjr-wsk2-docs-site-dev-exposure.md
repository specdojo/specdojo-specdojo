---
specdojo:
  id: prj-0001:pjr-wsk2-docs-site-dev-exposure
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T12:34:32Z"
  due_on: null
  completed_at: "2026-12-30T12:55:19Z"
  conclusion: docs-site の dev が、脆弱な Vite のまま外からの接続を受け付ける起動を止め、直し方を示すようにした
  derived_from:
    - PJR-HX49
---

# PJR-WSK2 docs-site が、古い Vite のまま外からの接続を受け付ける起動を止めて直し方を示す

## 1. 概要

docs-site の利用者の環境にも重大な脆弱性のある Vite が入り、リモート開発のガイドが外へ公開する起動を案内しているため

## 2. 入力

- Vite の警告は <https://github.com/advisories/GHSA-p4f5-76q4-ffq7>。外へ公開した開発用サーバーで、認証なしに任意のコードが動く。修正版は 6.4.6・7.3.8・8.1.7・8.2.5・8.3.7。docs-site が使う VitePress 1.6.4 は Vite 5 系を要求し、5 系の修正版は無い
- 依存の差し替え（npm の overrides）は利用者のリポジトリの設定だけが効くため、docs-site の更新だけでは直らない。overrides の vitepress の下で vite を ^6.4.6 にすると、開発用サーバーと本番用の組み立てが動くことを、2026-12-30 に確かめた
- 起動の入口は cli:packages/docs-site/bin/specdojo-docs-site.js。リモート開発のガイドは cli:docs/ja/specdojo/guides/remote-host-development-guide.md
- indie が 2026-12-30 に案 A と、この項目の実装を承認した。0.23.2 に入れる

## 3. 完了条件

- `specdojo-docs-site dev` が、重大な脆弱性のある版の Vite（4.0.0 以上 6.4.6 未満、7.0.0 以上 7.3.8 未満、8 系の未修正の版）のまま、自分の端末の外からの接続を受け付ける指定で起動されたときに、起動の前に止まる
- 止まったときの文に、理由・入っている Vite の版・直し方（利用者側の依存の差し替えの書き方）・自分の端末だけで待ち受ける起動の仕方が出る
- 判定は、VitePress が実際に使う Vite の版で行う。版が分からないときの扱いを決め、理由を対応結果に書いている
- 待ち受けの指定の書き方の違い（値の無い `--host`、`--host=<値>`、IPv6、localhost と 127.0.0.0/8 など）を判定でき、自分の端末だけの待ち受けと修正済みの版では、今までどおり起動する
- 危険を承知で起動する指定を足すかを決め、理由を対応結果に書いている
- `build`・`preview`・`mermaid`・`d2`・`generate` の動きは変わらない
- 上の動きを自動テストで確かめている。テストは実際に外へ公開するサーバーを起動しない
- 日本語と英語のリモート開発のガイドと、`docs-site` の README に、外からの接続を受け付ける前に Vite を差し替えることと、その書き方を足している。同じ起動を案内しているほかの箇所も確かめている
- 版と変更履歴は変えず、「CHANGELOG に書く事項」に区分と文案を書く。検査とテストの全体は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                   |
| --- | ---------------------------------------- | ---- | ---- | ---------------------- |
| 1   | 起動の前の判定と案内を足し、テストを書く | DEV  | done | テストの実行は親の検証 |
| 2   | ガイドと README に差し替えの方法を書く   | DEV  | done | 日英のガイドと README  |

## 5. 対応結果

### 5.1. 実施内容

- `cli:packages/docs-site/src/dev-guard.mjs`（型は `dev-guard.d.mts`）を足し、`cli:packages/docs-site/bin/specdojo-docs-site.js` の `dev` だけで起動の前に判定する。止まるときは終了コード 1 で、理由・Vite の版・`overrides` の書き方・自分の端末だけの起動方法を出す（文は既存の bin に合わせて英語）。
- 対象の版は、4.0.0 以上 6.4.6 未満、7.0.0 以上 7.3.8 未満、8.0.0 以上 8.1.7 未満、8.2.0 以上 8.2.5 未満、8.3.0 以上 8.3.7 未満（2026-12-30 に GHSA-p4f5-76q4-ffq7 で確認）。版は、VitePress の位置から解決した `vite` の `package.json` で読む。
- 待ち受けの指定は VitePress と同じ読み方で判定する。`localhost`・`127.0.0.0/8`・`::1` だけを自分の端末とする。`--host` を複数回指定して値が配列になる場合は、全アドレスで待ち受けることがあるため外部扱いにする。
- テストは `cli:tests/packages/docs-site/dev-guard.test.ts`。起動の確認は、偽の VitePress を置いた一時ディレクトリで行い、サーバーを起動しない。
- ガイド（日英。英語版の翻訳元の版も更新）と `cli:packages/docs-site/README.md` に差し替え方を足した。

### 5.2. 判断

- 版が分からないときは止める（読み取れない、`vite` 以外の package への別名差し替えを含む）。止まるのは外部へ公開する指定だけで、自分の端末だけの起動はできる。一方、誤って起動すると認証なしの任意コード実行になる。
- 危険を承知で起動する指定は足さない。認証なしの任意コード実行であり、`overrides` による修正か自分の端末だけの待ち受け（SSH のポート転送）で代えられる。
- ほかの案内: `npm run docs:dev`（本体リポジトリ、`--host 0.0.0.0`）は、手元の導入済みの Vite が 6.4.6 なので起動できる。`docs-editing-guide`・`project-move-guide` は外へ公開する指定を案内していない。環境の準備ガイドの `npm run dev -- --host` は利用者のプロダクトの開発サーバーで、docs-site の起動ではないため変えていない。

### 5.3. CHANGELOG に書く事項

- 区分: 不具合修正（セキュリティ）。移行の注意にも書く。
- 文案: 「`specdojo-docs-site dev` は、脆弱な版の Vite（GHSA-p4f5-76q4-ffq7）のまま、または版が分からないまま、外からの接続を受け付ける指定（`--host` など）をすると起動しないようになりました。外へ公開するときは、利用リポジトリの `package.json` の `overrides` で `vitepress` の下の `vite` を `^6.4.6` にしてください。自分の端末だけで使う起動は変わりません。」

### 5.4. 残課題

- `cli:packages/docs-site/package.json` の `overrides` は `vite` が `^6.4.4` で、脆弱な版を許す。保護されたファイルのため変えていない。`^6.4.6` への引き上げと lock の更新を提案する（利用者には効かない）。
- 環境の準備ガイドの `--host` の案内に、Vite の版の注意を足すかは未判断。

## 6. 関連ドキュメント

- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
