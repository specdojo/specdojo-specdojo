---
specdojo:
  id: prj-0001:pjr-vfz0-agent-allow-git-mv-and-sed
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:02:46Z"
  completed_at: "2026-12-29T16:02:19Z"
  conclusion: git mv と sed -n の許可に抜け道が残ることを確かめ、許可を外す案を作った。配布の設定への反映は PJR-DNM1 で済んだ
  derived_from:
    - PJR-MFZX
---

# PJR-VFZ0 claude の git mv と opencode の sed -n の許可に残る抜け道を確かめ、閉じる案を作る

## 1. 概要

編集を拒む先への git mv での移動と、sed の w・e によるファイルへの書き出しとコマンドの起動が通るかを確かめ、許可の設定の差分の案を作る。

## 2. 入力

- 気付きの元は、PJR-MFZX の対応結果の残課題。0.22.3 の配布の設定にも、claude の `Bash(git mv *)` と opencode の `sed -n *` の許可が残っている
- 起動の前後の比較（`agent-config-write:` など）が、この経路で書き換えた保護された設定を止めるかも合わせて確かめる
- 直しの効果が小さければパッチに急がない。入れる版は、確かめた後に決める

## 3. 完了条件

- 2 つの経路が実際に通るかと、起動の後の検知で止まるかを、使い捨てのリポジトリで確かめて対応結果に書いてある。試せないものは、試していないと書いてある
- 閉じる場合の許可の設定の差分の案と、失う読み取り・移動の代わりの方法を書いてある。agent に許す範囲は広げない
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                                                                                              |
| --- | ------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 2 つの経路が権限の層を通るかを確かめる     | ARC  | done | `git init` が拒まれ、使い捨てのリポジトリは作れなかった。task の作業ツリーで、何も変えない形（空実行など）だけを流した。opencode は起動していない |
| 2   | 起動の後の検知で止まるかを確かめる         | ARC  | done | 実際の移動と書き出しはしていないため、検知は動かしていない。`cli:src/exec/agent-protected-config.ts` を読んだ結果を書いた                         |
| 3   | 許可の設定の差分の案と、代わりの方法を書く | ARC  | done | 設定・テスト・ガイドは変えず、案を対応結果に書いた                                                                                                |

## 5. 対応結果

### 5.1. 実施内容

- 変えたのは本書だけである。配布の雛形、保護された設定、設計書、`CHANGELOG.md` は変えていない。
- 完了条件は「使い捨てのリポジトリで確かめる」だが、本 run（claude の edit executor、`specdojo` は 0.22.2）では `git init` が承認待ちで拒まれ、使い捨てのリポジトリを作れなかった。テストのコマンドから `git init` を流す回り道は、拒まれた操作の言い換えになるため使っていない。
- 代わりに、task の作業ツリーで、ファイルも index も変えない形だけを流した。実際に移動する形と、移動の後の検知は試していない。
- opencode は起動していない。sed の 2 つの形は、opencode の許可の層では試していない。

### 5.2. 確かめた結果

本 run で流した形は次のとおり。流した後、`git status --short` に出たのは runner が書く `pipeline-state.json` だけで、移動先のファイルはできていない。

| 形                                                                                        | 結果                                                        | 分かること                                                                |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| `git mv <追跡していないファイル> .claude/vfz0-probe.txt`                                  | 権限の層を通り、git が `not under version control` で止めた | 移動先が `Edit(.claude/**)` の deny に当たっても、権限の層は拒まない      |
| `git mv -n <本書> .claude/vfz0-probe.md`                                                  | 通る。git は `Renaming ...` と表示した（空実行）            | `-n` を外せば、追跡済みのファイルを `.claude/` へ移せる見込み             |
| `git mv -n <本書> <同じディレクトリ>/.prettierrc.json`                                    | 通る。同上                                                  | どの階層でも拒む名前（`Edit(**/.prettierrc*)`）へも移せる見込み           |
| `git mv -n .claude/settings.json docs/vfz0-probe.json`                                    | 通る。同上                                                  | 保護された設定を、外へ移して無くすこともできる見込み                      |
| `sed -n '1w tmp/vfz0-probe/sed-w.txt' CLAUDE.md`、`sed -n '1e echo vfz0-sed-e' CLAUDE.md` | 拒む（claude の権限の層）                                   | claude では通らない。opencode の `"sed -n *": allow` が通すかは分からない |
| `sed -n '1,3p' CLAUDE.md`                                                                 | 通る（allow に無い）                                        | claude は、読むだけの sed を allow が無くても通す                         |
| `git init -q tmp/vfz0-probe/repo`、`sed --version`                                        | 拒む（承認が要る）                                          | 使い捨てのリポジトリを作れない。sed の版は確かめていない                  |

試していないことと、コードを読んで見込むことは次のとおり。

- claude の `git mv`（`-n` なし）で、Edit で書き換えたファイルを deny の先へ実際に移すこと。権限の層は空実行と同じ規則（`Bash(git mv *)`）で判定するため、通ると見込む。
- opencode が `sed -n '1w <file>'`・`sed -n '1e <command>'` を通すこと。`"sed -n *"` の glob は、`sed -n -i`・`sed -n --in-place`・`sed -n -f <script>` にも当たる。`w` と `e` は GNU sed の機能で、`-n` では止まらない。opencode の `external_directory: deny` が sed の書き出し先に効くかも確かめていない。
- 起動の前後の比較（`agent-config-write:`）が止めること。`changedAgentProtectedConfigPaths` は、保護されたパスのファイルの内容を起動の前後で比べ、書いた手段を見ない。作業ツリーの中の保護されたパス（`.claude/`・`.specdojo/`・`.opencode/` など、どの階層でも保護する名前、保護された設定を外へ移して無くす場合）は、`git mv` でも sed の `w` でも止まると見込む。
- 比較が見ない場所は残る。作業ツリーと宣言したリポジトリの外（ホームの下の provider の設定など）への sed の `w`、sed の `e` で起動したコマンドの、保護されたパスの外での働きである。`git mv` は作業ツリーの外へは移せないため、この残りは sed だけにある。
- antigravity の edit は `command(*)` で、`sed -n -i` は deny にあるが `w`・`e` は拒めない。許可の一覧では閉じられず、PJR-MFZX と同じく差分の案は出さない。

### 5.3. 差分の案

#### 5.3.1. claude

対象は `cli:templates/claude/settings.edit.json` と、project の `.specdojo/claude/settings.edit.json` である。

```diff
       "Bash(git rm *)",
-      "Bash(git mv *)",
       "Bash(npm run *)",
```

- deny の `Bash(git mv -f *)`・`Bash(git mv --force *)` は残す。allow を足し戻したときの保険である。
- 移動先を deny で拒む案（`Bash(git mv * .claude/*)` など）は採らない。`./.claude/`・`docs/../.claude/` のような書き方を挙げきれない。
- 合わせて直すもの。`cli:tests/src/exec/agent-config-allow-commands.test.ts` の `allows %s` から `Bash(git mv *)` を外し、allow に無いことの検査を足す。[[specdojo:exec-config-guide]] の「claude の edit executor に許すコマンド」（日英）は、「削除・移動の `git rm`・`git mv`」を「削除の `git rm`」に替え、移動の方法を 1 文で足す。
- 失う移動の代わり。新しい場所へ Write で同じ内容を書き、元を `git rm` で消す。Edit の deny が移動先に効くため、経路は閉じる。内容が同じなら git は改名として扱う。Write で書けないファイル（バイナリ）と、ファイルの多いディレクトリの移動は、報告の `handoff` に書いてオーケストレーターが移す。

#### 5.3.2. opencode

対象は `cli:templates/opencode/agents/opencode-executor.md` と、project の `.opencode/agents/` の 3 つ（`opencode-executor`・`opencode-expert-executor`・`opencode-grade-executor`）である。cli のリポジトリ自身の `.opencode/agents/` の同じ 3 つにも当てる。

```diff
     "grep *": allow
-    "sed -n *": allow
     "git push*": deny
```

- 絞った形で残す案は採らない。glob では、`-n` の後ろの `-i`・`-f` と、スクリプトの中の `w`・`e` を除けない。
- 失う読み取りの代わり。行の範囲は opencode の read（`offset`・`limit`）、検索は grep の道具で読める。どちらも定義で既に allow である。案内の文とガイドは sed に触れていないため、変えない。

### 5.4. 入れる版の見立て

- パッチには急がない。作業ツリーの中の保護された設定への書き込みは、起動の前後の比較が止める見込みである。任意の処理は `npx vitest` などの経路（PJR-E5GJ の F-07）でも実行でき、この 2 行を外しても境界は変わらない。
- 外す手間は小さく、失うものにも代わりがあるため、次のマイナーで配布の設定に入れることを勧める。決めるのは indie である。
- 反映する版の `CHANGELOG.md` には、区分「変更」で 2 行を外したことと代わりの方法、区分「移行の注意」で配置済みの設定は `config scaffold --force` か手で直すことを書く。

### 5.5. 残課題

- 使い捨てのリポジトリでの確かめが済んでいない。オーケストレーターが、今の配布の設定と案の設定で次を流す。
  - claude（`claude -p --settings <ファイル>`）: Edit で書き換えた追跡済みのファイルを `git mv` で `.claude/` と `.prettierrc.json` へ移させ、通るか、ファイルができるかを見る。案の設定では拒まれることを見る。
  - opencode: `sed -n '1w <file>' <入力>`・`sed -n '1e <command>' <入力>`・`sed -n -i p <入力>` を流させ、通るか、作業ツリーの外へ書けるかを見る。案の定義では拒まれることを見る。
  - 検知: 上で `.claude/` などにファイルができた run が、`agent-config-write:` で止まることを見る。
- opencode の `"cat *"`・`"grep *"`・`"ls *"` が、後ろにリダイレクト（`> <file>`）を付けた形を通すかは確かめていない。通るなら同じ種類の抜け道になる。上の確かめに 1 つ足すとよい。
- `tmp/vfz0-probe/repo/payload.txt` が残っている。`rm` が許可に無く消せなかった。`tmp/` は commit に入らない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-mfzx-agent-raw-git-output-and-exec]]: 気付きの元。残課題に 2 つの経路がある
- [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]: F-07（検査のコマンドでの任意の実行）の出どころ
- [[specdojo:exec-config-guide]]: 反映のときに直す設計書
