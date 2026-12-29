---
specdojo:
  id: prj-0001:pjr-e20x-operations-templates
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-29T00:51:17Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-29T02:17:08Z"
  conclusion: 運用の型 5 種の template を日英で作り、0.23.0 のブランチへ取り込んだ。template は draft で、確定は残り 31 種と合わせて伺う。
---

# PJR-E20X 運用の template 5 種（opd-index・otp-index・otp・cop-index・cop）を作る

## 1. 概要

確定した運用の型に合わせ、章の見出しと記入欄のある template を日英で作る

## 2. 入力

- 確定した rulebook と sample を元にする。書き方は `opr-index-template` と `opr-template` にそろえる
- `opd-index` は本文に「template は不要」とあり、宣言も `not-needed` のため、両方を直す

## 3. 完了条件

- `cli:docs/ja/specdojo/templates/` に 5 種の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う
- 5 種の rulebook の `template` の宣言と本文が、できた template に合う。ほかの内容と文書の `status` は変えない。template は `draft` とする
- 使い捨てのリポジトリで `deliverable scaffold` を流し、最小の雛形でなく、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 成果物リファレンスの該当の行と、英語版（翻訳元のハッシュを含む）が合っている
- 対応結果に「CHANGELOG に書く事項」がある。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                       |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | template 5 種を日英で作る          | ARC  | done | 章と表の列は rulebook と sample に合わせた |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | done | 英語版の翻訳元のハッシュも合わせた         |

## 5. 対応結果

- `cli:docs/ja/specdojo/templates/` と `cli:docs/en/specdojo/templates/` に、`opd-index`・`otp-index`・`otp`・`cop-index`・`cop` の template を `draft` で作った。`opd-index` は 12 章、`otp-index` と `otp` は 11 章、`cop-index` と `cop` は 10 章とし、見出しの順と文言は rulebook と sample に合わせた
- 分冊用の `otp` と `cop` は、共通の内容を写さず「`otp-index` に従う」「`cop-index` に従う」と書き、差分と追加だけを書く形にした
- `otp-index`・`otp`・`cop-index`・`cop` の rulebook に `template` の宣言を足した。`opd-index` は `not-needed` を `specdojo:opd-index-template` に替え、template を不要とする文を、骨組みは template を正本とする文に置き換えた。英語版も同じに直した。ほかの内容と `status` は変えていない
- 成果物リファレンス（日本語版・英語版）の該当の 5 行に template へのリンクを足した。`index kata-column --check` は最新と判定した
- **scaffold の確認はできていない**: `deliverable scaffold` は agent の実行中は CLI が拒むため（`SPECDOJO_AGENT_ROLE`）、流せなかった。使い捨てのリポジトリの設定ファイルも、保護された設定として作成を拒まれた。コードを読んだ範囲では、rulebook の宣言が指す template を読む作りになっている
- 再開の指示により、日英の `cop-template.md` と `otp-template.md` の HTML コメントから山括弧のプレースホルダを除き、「文書 ID の `cop-`（`otp-`）の後ろの部分を書く」の形に直した。英語版の翻訳元のハッシュも計算し直した。検査の結果は親の検証で確かめる

残課題:

- agent の外で、使い捨てのリポジトリに 5 種を載せたカタログを置いて `deliverable scaffold` を流し、最小の雛形でなく今回の template から作られることを確かめる
- `ready` の rulebook が `draft` の template を指すため、`index kata-column` が 5 件の警告を出す。template を確定すると消える
- 英語版の `dct-architecture-template.yaml` の翻訳元のハッシュが古い。この項目では触れていないファイルのため、直していない
- 確認の途中で作った `tmp/scaffold-check/` を消せず、作業ツリーに残した。commit の対象外である

CHANGELOG に書く事項:

- 運用方針の入口（`opd-index`）、運用切替計画（`otp-index`・`otp`）、カットオーバー計画（`cop-index`・`cop`）の template を、日本語版と英語版で足した。`deliverable scaffold` でこれらの文書を作ると、最小の雛形ではなく、章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない

## 6. 関連ドキュメント

- [[specdojo:opd-index-rulebook]]
- [[specdojo:otp-index-rulebook]]
- [[specdojo:otp-rulebook]]
- [[specdojo:cop-index-rulebook]]
- [[specdojo:cop-rulebook]]
- [[specdojo:template-authoring-standard]]
