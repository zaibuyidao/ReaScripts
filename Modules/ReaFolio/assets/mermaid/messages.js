// ReaFolio updates the document language when its language setting changes.
const languages = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko'];
const messages = {
  title: [
    'Mermaid diagram error', 'Mermaid 图表错误', 'Mermaid 圖表錯誤',
    'Mermaid 図のエラー', 'Mermaid 다이어그램 오류',
  ],
  edit: [
    'Double-click to edit Mermaid source', '双击编辑 Mermaid 源码', '按兩下編輯 Mermaid 原始碼',
    'ダブルクリックで Mermaid のソースを編集', '두 번 클릭하여 Mermaid 소스 편집',
  ],
  position: [
    'line {line}, column {column}', '第 {line} 行，第 {column} 列', '第 {line} 行，第 {column} 欄',
    '{line} 行目、{column} 列目', '{line}행 {column}열',
  ],
  node: [
    'Missing node ID. Check both ends of the arrow.',
    '缺少节点 ID，请检查箭头两端的节点。',
    '缺少節點 ID，請檢查箭頭兩端的節點。',
    'ノード ID がありません。矢印の両端を確認してください。',
    '노드 ID가 없습니다. 화살표 양쪽의 노드를 확인하세요.',
  ],
  direction: [
    'Unknown direction. Use TB, TD, BT, LR or RL.',
    '方向无效，请使用 TB、TD、BT、LR 或 RL。',
    '方向無效，請使用 TB、TD、BT、LR 或 RL。',
    '方向が無効です。TB、TD、BT、LR、RL のいずれかを指定してください。',
    '방향이 올바르지 않습니다. TB, TD, BT, LR, RL 중 하나를 사용하세요.',
  ],
  arrow: [
    'Missing message arrow. Use a form such as A->>B: Hello',
    '缺少消息箭头，例如 A->>B: 你好',
    '缺少訊息箭頭，例如 A->>B: 你好',
    'メッセージの矢印がありません。記述例 A->>B: こんにちは',
    '메시지 화살표가 없습니다. 입력 예시 A->>B: 안녕하세요',
  ],
  message: [
    'Add a colon followed by the message text.',
    '请在接收方后加英文冒号和消息内容。',
    '請在接收方後加半形冒號和訊息內容。',
    '受信側の後に半角コロンとメッセージを入力してください。',
    '수신자 뒤에 콜론과 메시지를 입력하세요.',
  ],
  quote: [
    'Missing closing quote.', '字符串缺少结束引号。', '字串缺少結尾引號。',
    '閉じ引用符がありません。', '닫는 따옴표가 없습니다.',
  ],
  unclosed: [
    'Unclosed expression. Check the closing bracket or end marker.',
    '表达式未闭合，请检查括号或结束标记。',
    '運算式未結束，請檢查括號或結束標記。',
    '式が閉じていません。閉じ括弧または終了記号を確認してください。',
    '식이 닫히지 않았습니다. 닫는 괄호나 종료 기호를 확인하세요.',
  ],
  character: [
    'Unexpected character. Check the punctuation here.',
    '存在无法识别的字符，请检查此处的标点。',
    '有無法辨識的字元，請檢查此處的標點。',
    '予期しない文字があります。この位置の記号を確認してください。',
    '예상하지 못한 문자가 있습니다. 이 위치의 기호를 확인하세요.',
  ],
  SYNTAX: [
    'Syntax error. Check the symbols and indentation here.',
    '语法错误，请检查此处的符号和缩进。',
    '語法錯誤，請檢查此處的符號和縮排。',
    '構文エラーです。記号とインデントを確認してください。',
    '구문 오류입니다. 기호와 들여쓰기를 확인하세요.',
  ],
  SEMANTIC: [
    'Invalid diagram definition. Check the names and references.',
    '图表定义有误，请检查名称和引用。',
    '圖表定義有誤，請檢查名稱和參照。',
    '図の定義に誤りがあります。名前と参照先を確認してください。',
    '다이어그램 정의가 잘못되었습니다. 이름과 참조를 확인하세요.',
  ],
  UNSUPPORTED_DIAGRAM: [
    'Unrecognized diagram type. Start with a supported type such as flowchart.',
    '无法识别图表类型，请以支持的类型开头，例如 flowchart。',
    '無法辨識圖表類型，請以支援的類型開頭，例如 flowchart。',
    '図の種類を認識できません。先頭に flowchart などの種類を指定してください。',
    '다이어그램 유형을 인식할 수 없습니다. flowchart 등 지원되는 유형으로 시작하세요.',
  ],
  UNSUPPORTED_FORMAT: [
    'This diagram cannot be displayed as SVG.', '此图表不支持 SVG 格式。', '此圖表不支援 SVG 格式。',
    'この図は SVG 形式で表示できません。', '이 다이어그램은 SVG로 표시할 수 없습니다.',
  ],
  LIMIT: [
    'The diagram exceeds a rendering limit. Simplify it or split it into smaller diagrams.',
    '图表超出渲染限制，请简化图表或拆分成多个图表。',
    '圖表超出繪製限制，請簡化圖表或拆分成多個圖表。',
    '描画の上限を超えました。図を簡略化するか分割してください。',
    '렌더링 한도를 초과했습니다. 다이어그램을 단순화하거나 여러 개로 나누세요.',
  ],
  LOAD_FAILED: [
    'Could not load the local Mermaid library. Check the installation.',
    '无法加载本地 Mermaid 库，请检查安装文件。',
    '無法載入本機 Mermaid 程式庫，請檢查安裝檔案。',
    'ローカルの Mermaid ライブラリを読み込めません。インストール先を確認してください。',
    '로컬 Mermaid 라이브러리를 불러올 수 없습니다. 설치 파일을 확인하세요.',
  ],
  NOT_LOADED: [
    'A resource needed by this diagram is unavailable.',
    '缺少绘制此图表所需的资源。',
    '缺少繪製此圖表所需的資源。',
    'この図の描画に必要なリソースがありません。',
    '다이어그램을 그리는 데 필요한 리소스가 없습니다.',
  ],
  INTERNAL: [
    'Could not display the diagram. The source is still available.',
    '无法显示图表，源码已保留。', '無法顯示圖表，已保留原始碼。',
    '図を表示できません。ソースは保持されています。',
    '다이어그램을 표시할 수 없습니다. 소스는 그대로 유지됩니다.',
  ],
};

function translate(key) {
  return messages[key][Math.max(0, languages.indexOf(document.documentElement.lang))];
}

export const editHint = () => translate('edit');

// Prefer Mermaid's structured diagnostics. Never show a raw exception, which
// can include the note text or the URL of a local runtime file.
function reason(error) {
  const code = error?.diagnostics?.[0]?.code;
  if (code === 'UNKNOWN_DIRECTION') return 'direction';
  if (code === 'UNCLOSED_STRING') return 'quote';
  if (code?.startsWith('UNCLOSED')) return 'unclosed';
  if (code === 'UNEXPECTED_CHARACTER') return 'character';
  if (code === 'UNEXPECTED') {
    const expected = error.expected?.[0];
    if (expected === 'a node id') return 'node';
    if (expected?.startsWith('an arrow')) return 'arrow';
    if (expected?.startsWith('a message text')) return 'message';
  }
  return Object.hasOwn(messages, error?.code) ? error.code : 'INTERNAL';
}

export function errorNotice(error, theme) {
  const dark = theme === 'dark';
  const notice = document.createElement('small');
  notice.className = 'mermaid-error';
  notice.setAttribute('role', 'status');
  notice.contentEditable = 'false';
  notice.style.cssText = 'display:flex; align-items:flex-start; gap:9px; padding:10px 12px;' +
    'border-left:3px solid; border-radius:4px; white-space:normal; overflow-wrap:anywhere;' +
    'text-align:left; font:normal 13px/1.55 system-ui,sans-serif; user-select:none;' +
    (dark ? 'background:#402c30; color:#ffb4ab; border-color:#f1877e'
          : 'background:#fff1ef; color:#a12a21; border-color:#d54a3d');

  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  icon.style.cssText = 'flex:none; margin-top:2px; width:14px; height:14px; text-align:center;' +
    'border:1.5px solid currentColor; box-sizing:content-box; border-radius:50%; font:bold 12px/14px system-ui';
  icon.textContent = '!';
  const body = document.createElement('span');
  const title = document.createElement('span');
  title.style.fontWeight = '600';
  title.textContent = translate('title');
  body.append(title);
  // Errors without parse diagnostics default to 1:1 even for load failures.
  if (error?.diagnostics?.length && error.line > 0 && error.column > 0) {
    body.append(' · ' + translate('position').replace('{line}', error.line).replace('{column}', error.column));
  }
  body.append(document.createElement('br'), translate(reason(error)));
  notice.append(icon, body);
  return notice;
}
