---
specdojo:
  id: prj-0001:pjr-ygb8-command-reference-headings-register
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:48:17Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T03:08:33Z"
  conclusion: register の章にサブコマンドごとの見出しを立て、説明を見出しの下にまとめた（見出し 8 → 17）。
  derived_from:
    - PJR-GQHB
  depends_on:
    - PJR-GQHB
---

# PJR-YGB8 コマンドリファレンス: register の章にサブコマンドごとの見出しを立てる

## 1. 概要

分けた後のコマンドリファレンスで、「`<コマンド>` は、…」の段落とオプション・例をサブコマンドごとの見出しの下にまとめる（register）。本文の文は変えない。

## 2. 入力

- indie の提案（2026-12-20）: コマンドリファレンスが約 445KB・2,943 行の 1 ファイルで、「`catalog validate` は、…」の形の段落が 98 か所あり見出しが無い。分けて、サブコマンドごとに見出しを立てて読みやすくする。

## 3. 完了条件

- 対象は、分けた後のコマンドリファレンスのうち register のファイルとする。
- サブコマンドごとに見出しを立てる。見出しは `### 2.3. register add` のように、章番号とコマンドの名前だけにする（`specdojo` は付けない）。サブコマンドが少ないコマンドは、コマンドごとの見出しでもよい。
- 「`<コマンド>` は、…」の形の段落と、そのコマンドのオプションの表・例・注意を、そのコマンドの見出しの下に移す。複数のコマンドに共通する説明は、章の冒頭に残す。
- 本文の文は変えない。移すことと見出しを立てることだけにする。見出しの重複や順番の入れ替えで読みにくくなる箇所は、変えずに対応結果に書く。
- ほかの文書から、このファイルの章の名前で指している参照（「の「…」」）が、見出しの変更で迷子にならないように付け替える。付け替えた件数を対応結果に書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通し、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。直す前と後で、本文の行（見出しを除く）が欠けていないことを確かめ、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

- 2 回目（2026-12-20 のオーケストレーターの確かめ）: 1 回目で本文の欠けは無かったが、見出しの無いサブコマンドが残った。`specdojo register --help` の一覧のうち、`register scaffold`・`register views`（`build`・`list` の説明を含む）・`register renumber` にも見出しを立て、その説明の段落・表・例を見出しの下に移す。1 回目の見出しの名前は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | register の章をサブコマンドごとの見出しに組み替える | DEV | done | `command-reference-register.md` の「1. register」の下に 1.1〜1.6 の見出しを立てた |
| 2   | ほかの文書の章名での参照を付け替える | DEV | done | 10 か所 |
| 3   | 本文の行が欠けていないことを確かめる | DEV | done | 2 回目の指示により、統合の後にオーケストレーターが Git で行う。executor では流していない |
| 4   | 検査を流す | DEV | done | `lint:md`・`lint:fm`・`docs:build` は親の検証とオーケストレーターの確かめで流す |
| 5   | 2 回目: register scaffold・views・renumber に見出しを立てる | DEV | done | 1.8〜1.10 を足し、該当の段落を移した。本文は変えていない |

## 5. 対応結果

`cli` の `docs/ja/specdojo/references/command-reference-register.md` を、「1. register」の下にサブコマンドごとの見出しを立てて組み替えた。見出しは次のとおり。

| 見出し | 入れた段落 |
| --- | --- |
| 1. register（章の冒頭） | コマンド一覧の表、主要オプションの表、複数のコマンドにまたがる説明（日時の自動記入、`--by`、`--registered` / `--completed`、`--commit`、表示の時刻、event の記録、ガイドへの参照） |
| 1.1. register add | 起票、`--start-on`、`--input`、`--commit-type`、`--approach` と対象の解決、type、`--batch`、`--section`、`--from`、`--depends-on`、外部 project への起票、カタログ・strategy を作る approach、kata authoring |
| 1.2. register update | 承認つきの autopilot、`--topic`、`--section` / `--section-file`、「作業内容」の表の更新と追記 |
| 1.3. register start / wait / review / close / reject / defer / reopen | note の close、複数項目の状態遷移 |
| 1.4. register triage | project 間の受信箱と仕分け |
| 1.5. register changes | 変化の一覧 |
| 1.6. register history | 履歴の再構成 |
| 1.7. 専用ブランチの操作 | 元の 1.1（番号だけ 1.1.x → 1.7.x に振り直した。`branch-*` の 5 つの見出しは変えていない） |
| 1.8. register scaffold | 表にあった `sh` の例のコードブロックのみ（元のファイルに説明の段落が無く、文は足していない） |
| 1.9. register views | `register build` の検証の段落（元のファイルに `register list` の説明は無く、含めていない） |
| 1.10. register renumber | 章の冒頭にあった振り直し・運用ガイドの段落 |

- 本文の文は変えていない。段落・表・コードブロック・箇条書きの塊をそのまま移し、見出しと番号だけを足した。
- 判断した箇所: 状態遷移の 7 コマンドは、段落が共通のため 1 つの見出し（1.3）にまとめた。`--batch` と、`add` / `update` に共通のオプションは `add` に置いた。`register add` の段落の最初の文に「`register` 系コマンドはすべて…」の共通の説明が含まれるが、段落を分けないため `register add` に置いた。主要オプションの表は複数のコマンドにまたがるため章の冒頭に残した。2 回目で、`register scaffold`・`register views`・`register renumber` にも見出し（1.8〜1.10）を立て、該当の段落を移した。1 回目の見出しの番号と名前を変えないため、1.7 の後ろに足しており、読み順では `branch-*` の節の後ろになる。
- 順番の入れ替え: 元は `update` の段落が `add` の段落の間に混ざっていたため、読み順は変わった。内容の変更は無い。
- 参照の付け替え: ほかの文書の「の「register」」を、移した先の章に 10 か所付け替えた（`exec-operation-guide`・`kata-guide`・`ryu-guide` 各 1、`coordinator-orchestrator-guide` 2、`register-operation-guide` 6）。アンカー付きの参照は無い。「register branch-merge」を指す参照はそのまま通る。章全体や共通の説明を指す参照（`--commit`・`--by`・一覧・orchestrator の参照）は「register」のまま残した。
- 本文の行の確かめ: executor のサンドボックスで `git` と `python3` が許可されず、直す前と後の差分を流せなかった。直す前の行は元のファイルから行の範囲ごとに写している。オーケストレーターが、直す前の `HEAD` のファイルと見出し・空行を除いて並べ替えて比べる。
- 検査: `npm run lint:md`・`npm run lint:fm` は親の検証で流す。`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。

### 5.1. CHANGELOG に書く事項

- 区分: 変更
- 行の文案: CLI コマンドリファレンス（register）の章に、サブコマンドごとの見出し（`register add`・`register update` など）を立てました。説明の文は変えていません（PJR-YGB8）。

オーケストレーターの確かめ（2026-12-20）: 直す前と後で本文の行を比べ、欠けは無かった（足した 9 行は一覧の表にある例と同じコマンドの例と、そのコードブロックの行）。見出しは 8 から 17。develop に取り込んだ後、文書サイトのビルドが成功した（dead link 0 件）。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[prj-0001:pjr-gqhb-command-reference-split]]
