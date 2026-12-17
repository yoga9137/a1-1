const btn = document.getElementById('copyBtn');
  const status = document.getElementById('status');
  btn.addEventListener('click', async () => {
    const text = document.getElementById('message').value.trim();
    if (!text) { status.textContent = '먼저 보낼 내용을 입력해 보세요.';
      document.getElementById('message').focus(); return;
    }
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = '복사됐어요. 카카오톡에 붙여넣을 수 있어요.'; }
    catch {
      const m=document.getElementById('message');
      m.focus(); m.select();
      status.textContent='내용이 선택됐어요. 길게 눌러 복사하세요.'; }
  });

  // DOM 예시: 요소 찾기 -> 글자와 색 바꾸기
  const domText = document.querySelector('#domText');
  const domBtn = document.querySelector('#domBtn');
  const domCount = document.querySelector('#domCount');
  let domClicks = 0;
  domBtn.addEventListener('click', () => {
    domClicks += 1;
    if (domClicks % 2 === 1) {
      domText.textContent = '자비스가 일하고 있어요!';
      domText.style.color = '#c814ce';
      // 버튼 글자색 바꾸기.
      // domBtn.style.color = '#ff0000';
    } else {
      domText.textContent = '자비스가 대기 중이에요.';
      domText.style.color = '';
      // domBtn.style.color = '';
    }
    domCount.textContent = '버튼을 ' + domClicks + '번 눌렀어요.';
  });

  // onclick vs addEventListener 비교
  const eventLog = document.getElementById('eventLog');
  const log = (text) => {
    const li = document.createElement('li');
    li.textContent = text;
    eventLog.appendChild(li);
  };
  const onclickBtn = document.getElementById('onclickBtn');
  onclickBtn.onclick = () => log('onclick 첫 번째 동작');
  onclickBtn.onclick = () => log('onclick 두 번째 동작만 실행됐어요 (첫 번째는 덮어써짐)');

  const listenerBtn = document.getElementById('listenerBtn');
  const first = () => log('addEventListener 첫 번째 동작 실행');
  const second = () => log('addEventListener 두 번째 동작도 실행');
  listenerBtn.addEventListener('click', first);
  listenerBtn.addEventListener('click', second);

  document.getElementById('removeBtn').addEventListener('click', () => {
    listenerBtn.removeEventListener('click', second);
    document.getElementById('removeStatus').textContent = '두 번째 동작을 뗐어요. 이제 노란 버튼을 눌러 보세요.';
  });
