---
specdojo:
  id: prj-0001:pjr-fad1-templates-nfr
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:31:52Z"
  completed_at: "2026-12-29T02:52:59Z"
  conclusion: 非機能要件の型 9 種の template を日英で作り、0.23.0 のブランチへ取り込んだ。template は draft。
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-FAD1 非機能要件の型 9 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、非機能要件の 9 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `nfr-index`・`nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- 分冊 8 種は章の構成をそろえ、要件 ID と測定の表の列を共通にする。共通の recipe（`nfr-recipe`）と食い違わせない
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 対象の型ごとに日英の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う。sample の具体的な値を写していない。template の `status` は `draft` とする
- template が要らないと判断した型は、理由を対応結果に書き、宣言を `not-needed` にする
- rulebook の `template` の宣言と、template に触れた本文が、できた template に合う。ほかの内容と文書の `status` は変えない
- 成果物リファレンスの該当の行と、英語版の翻訳元のハッシュが合っている
- 使い捨てのリポジトリで `deliverable scaffold` を流し、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 対応結果に「CHANGELOG に書く事項」がある。`CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                          |
| --- | ---------------------------------- | ---- | ---- | --------------------------------------------- |
| 1   | template を日英で作る              | ARC  | done | 章と表の列は rulebook と sample に合わせた    |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | done | template に触れた本文は無く、宣言だけを足した |

## 5. 対応結果

- `cli:docs/ja/specdojo/templates/` と `cli:docs/en/specdojo/templates/` に、対象の 9 種の template を `draft` で作った。template が要らないと判断した型は無い
- 分冊 8 種は、概要の書き方（業務影響と基準の根拠）、要件 ID の列、測定・検証方法の後の「基準未達の記録先」「見直す契機」、関連ドキュメント導線の行の並びをそろえた。`nfr-index` への `part_of` も共通で入れた
- 要件一覧の列は `nfr-recipe` の定める標準 5 列とし、可用性だけ 6 列、運用だけ `領域` を足した。要件 ID は各分冊の接頭辞の `001` から置いた
- 測定の表は、どの分冊も `要件ID` で始め、測定方法・判定時期を必ず置いた。列の名前と足す列は、分冊ごとの rulebook と sample に従った。そのため「判定時期」と「判定タイミング」など、名前は分冊で違う
- 9 種の rulebook（日英）に `template` の宣言を足した。template に触れた本文は無かったため、本文は変えていない。`status` も変えていない
- 成果物リファレンス（日英）の該当の 9 行に template へのリンクを足した。`index kata-column --check` は最新と判定した
- 英語版の翻訳元のハッシュを合わせた。`index stale-translations` で、今回のファイルに古いものは無い
- **scaffold の確認はできていない**: `deliverable scaffold` は agent の実行中は CLI が拒むため（`SPECDOJO_AGENT_ROLE`）、流せなかった。コードを読んだ範囲では、rulebook の宣言が指す template を読み、`_LOCAL_ID_` などを置き換える作りになっている

残課題:

- agent の外で、使い捨てのリポジトリに 9 種を載せたカタログを置いて `deliverable scaffold` を流し、今回の template から作られることを確かめる
- 性能の測定の表は、sample に合わせて「測定環境・計測条件」を独立した列にした。`nfr-recipe` は「測定方法の中に書く」としており、書き方が違う。`nfr-recipe` を直すかを決める。`nfr-recipe` には、信頼性の「検証先」と可用性の「記録先」の列の記述も無い
- `ready` の rulebook が `draft` の template を指すため、`index kata-column` が 9 件の警告を出す。template を確定すると消える
- 英語版の `dct-architecture-template.yaml` の翻訳元のハッシュが古い。この項目では触れていないファイルのため、直していない
- 確認に使った `tmp/probe.mjs` を消せず、作業ツリーに残した。commit の対象外である

CHANGELOG に書く事項:

- 非機能要件の入口（`nfr-index`）と分冊 8 種（信頼性・可用性・保守性・完全性・機密性と安全性・性能・運用・操作性）の template を、日本語版と英語版で足した。`deliverable scaffold` でこれらの文書を作ると、最小の雛形ではなく、章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない

## 6. 関連ドキュメント

- [[specdojo:nfr-index-rulebook]]
- [[specdojo:nfr-reliability-rulebook]]
- [[specdojo:nfr-availability-rulebook]]
- [[specdojo:nfr-maintainability-rulebook]]
- [[specdojo:nfr-integrity-rulebook]]
- [[specdojo:nfr-security-safety-rulebook]]
- [[specdojo:nfr-performance-rulebook]]
- [[specdojo:nfr-operations-rulebook]]
- [[specdojo:nfr-usability-rulebook]]
- [[specdojo:nfr-recipe]]
- [[specdojo:template-authoring-standard]]
