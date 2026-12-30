---
specdojo:
  id: prj-0001:pjr-wsk2-docs-site-dev-exposure
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T12:34:32Z"
  due_on: null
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

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | 起動の前の判定と案内を足し、テストを書く | DEV  | open | -    |
| 2   | ガイドと README に差し替えの方法を書く   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
