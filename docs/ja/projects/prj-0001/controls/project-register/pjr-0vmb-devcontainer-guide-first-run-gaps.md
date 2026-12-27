---
specdojo:
  id: prj-0001:pjr-0vmb-devcontainer-guide-first-run-gaps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:33Z"
  commit_type: docs
  commit_scope: guides
---

# PJR-0VMB Dev Container のガイドに、導入の後でつまずく 4 点を書く

## 1. 概要

lock ファイルの扱い、公開するポートの足し方、コンテナの時刻、新しいサイトの土台の作り方を、Dev Container の準備と運用のガイドに書く

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の Windows（WSL・Dev Container）での確かめで見つけた（2026-12-27、specdojo 0.22.0）。利用者（indie）が起票を承認した
- lock ファイル: コンテナを作った後に .devcontainer/devcontainer-lock.json が未 commit で残った。配布の文書と .gitignore に説明が無い。Dev Container CLI が Features の版を固定するために作るファイルと見ている
- ポート: 作られる devcontainer.json の appPort は 5173 だけ。Astro の既定の 4321 はホストのブラウザで開けず、npm run dev -- --host --port 5173 で開けた
- 時刻: コンテナの中で起票したときの画面の表示は 11:59 AM、記録は 2026-12-27T11:59:33Z で一致し、コンテナの時刻の帯は UTC だった（日本時間では 20:59）。日本時間の 0 時から 9 時に「今日」を期限にすると前の日になるおそれがあるが、ずれた例は見ていない
- 土台: package.json は保護されていて executor が作れないため、新しいサイトの土台作りは exec run だけでは終わらない。オーケストレーターが package.json を先に用意し、残りを exec run に任せて通した
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.22.1 に入れる。文書だけの直しで、導入の直後のつまずきを減らす

## 3. 完了条件

- `.devcontainer/devcontainer-lock.json` が何のファイルかを Dev Container の公式の資料で確かめ、commit するかどうかを書く。
- プロダクトの開発サーバーを Dev Container の外のブラウザで見る方法を書く。公開済みの 5173 番を使う方法と、`devcontainer.json` に別のポートを足す方法を載せ、足した後に出る差分の扱いにも触れる。
- コンテナの時刻の帯と、登録簿の日付への影響を実際に確かめ、結果を対応結果に書く。日付がずれる場合は、ガイドには書かずに対処の案を対応結果に書き、判断を仰ぐ。
- `package.json` が保護されていることと、新しいサイトを作るときの分担（オーケストレーターが先に用意し、残りを `exec run` に任せる）を書く。
- 書く場所は、環境の準備ガイドなど既にある文書から選び、同じ説明を重ねない。
- 日本語と英語の文書をそろえる。全件の lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 4. 作業内容

| No  | 作業                                        | 担当 | 状態 | メモ |
| --- | ------------------------------------------- | ---- | ---- | ---- |
| 1   | lock ファイル・ポート・時刻の動きを確かめる | DEV  | open | -    |
| 2   | ガイドの日本語と英語を直す                  | DEV  | open | -    |
| 3   | 検査を流し、対応結果にまとめる              | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
