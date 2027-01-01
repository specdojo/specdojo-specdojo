---
specdojo:
  id: prj-0001:xer-t-full-docs-mhd9-20270101t064554z-9d26853b
  type: exec-result
  task_id: T-FULL-DOCS-MHD9
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-MHD9/20270101T064554Z-9d26853b/plan.md
  started_at: "2027-01-01T06:46:10.964Z"
  completed_at: "2027-01-01T06:52:23.452Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:imp-interface
---

# Edit Result

## 1. 実施内容

- 影響調査（I/F）の下書き `docs/ja/projects/prj-0001/050-impact-analysis/imp-interface.md` を新規に作成しました。status は `draft` のままです。
- 6 つの I/F の影響度を、高 2・中 3・低 1 と判定しました。
- 対応方針、再評価条件、契約一覧への影響、未解決事項 5 件を記載しました。
- 実行者の検査では、対象ファイルの prettier 整形と markdownlint が通り、`npx specdojo catalog validate` も全カタログが OK でした。カタログの警告は別の文書に関するもので、対象成果物への指摘はありません。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/050-impact-analysis/imp-interface.md`: 影響調査（I/F）の下書きを新規に作成しました。`imp-business` を根拠に、連絡・記録・共有の手段へ SpecDojo を導入する影響を整理しています。6 つの I/F の影響度判定、対応方針、再評価条件、契約一覧への影響、未解決事項を記載し、「影響詳細一覧」の後に I/F テストへの影響の表を追加しました。

## 3. 申し送り

- 進め方と型の適用: 人による文脈（`_CONTEXT_`）の記入と、調査・選定の委任はなかった。imp-interface の rulebook・sample・template に沿い、imp-business、cdfd-jibungoto-planet、prj-overview、prj-scope、ifx-index、ifx-cmd-git-cli、ifx-cmd-github-cli、cbt-contracts、PJR-1F46、PJR-2BA6、PJR-5W8C を根拠にした。外部の調査は行っていない。
- BA の提案で PO の承認が要るもの: 各 I/F の対応方針、対象業務を「反復の運営」としたこと、切替日を初回のハックデーの開催日とした仮定、再評価の条件「2 回続けて」。
- 未決事項のうち登録簿に未起票の 4 件（記録の正本を切り替える時点、リポジトリの権限の範囲、Slack の発言を公開の登録簿に書ける範囲、使う AI provider と費用の負担者）は、question として起票するかを PM が判断する。記録の正本を切り替える時点は imp-business の同じ論点と 1 件にまとめる。管理用リポジトリの持ち方は PJR-2BA6 で起票済み。
- 型の気づき 1: specdojo:imp-interface-rulebook の「影響分析サマリ」の尺度は、システム間の連携を前提にしている。Slack や HackMD のように人が書いて人が読む手段では、契約互換性の「送受信」「改修」をそのまま当てはめにくく、本書で読み替えを 1 文足した。直し方の案: 人が読み書きする手段を対象にするときの契約の読み替え（何をどこに書き、誰がどれを正本として読むか）を、判定が分かれやすい場合の表に 1 行足す。
- 型の気づき 2: specdojo:imp-interface-rulebook の「影響分析サマリ」と「影響詳細一覧」では、導入で新しく加わる I/F（既存の送受信がない）の契約互換性の判定が書かれていない。本書は既存の受け渡しに影響しないため中とした。直し方の案: 新規の I/F の判定を、判定が分かれやすい場合の表に 1 行足す。
- 型の気づき 3: specdojo:imp-interface-rulebook の「位置づけ」はテストへの影響を契約一覧の行の見直しとして扱うと定めるが、本文要件と template に書く場所がない。QE の `done_criteria`（I/F テストへの影響が確認できること）を満たすため、「影響詳細一覧」の後に表を足した。直し方の案: 書く章と最低限の列を rulebook と template に示す。
- 型の気づき 4: specdojo:imp-interface-rulebook の「目的と適用範囲」「対応方針」は暦の日付を前提にしている。仮想のシナリオや計画の前の段階で、節目を期限に使ってよいかが書かれていない。直し方の案: 日付を置けない場合は節目と、日付へ置き換える担当・時点を書く、という例外を足す。
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していないため）

## 4. 進め方と型の適用

人による文脈（`_CONTEXT_`）の記入と、調査・選定の委任はありませんでした。そのため、本文へ反映して削除した元の指示はありません。外部の調査は行っていません。 型は `imp-interface` の rulebook・sample・template に沿いました。根拠には `imp-business`、`cdfd-jibungoto-planet`、`prj-overview`、`prj-scope`、`ifx-index`、`ifx-cmd-git-cli`、`ifx-cmd-github-cli`、`cbt-contracts`、`PJR-1F46`、`PJR-2BA6`、`PJR-5W8C` を使いました。 次は BA の提案で、PO の承認が必要です。各 I/F の対応方針、対象業務を「反復の運営」としたこと、切替日を初回のハックデーの開催日とした仮定、再評価の条件「2 回続けて」です。 未決事項のうち、記録の正本を切り替える時点、リポジトリの権限の範囲、Slack の発言を公開の登録簿に書ける範囲、使う AI provider と費用の負担者の 4 件は、登録簿に未起票です。管理用リポジトリの持ち方は `PJR-2BA6` で起票済みです。
