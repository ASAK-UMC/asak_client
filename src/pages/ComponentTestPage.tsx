import { useState } from 'react'
import { Button } from '@/shared/components/button/Button'
import { ButtonArea } from '@/shared/components/button/ButtonArea'
import { ProgressBar } from '@/shared/components/ProgressBar'
import { SearchBar } from '@/shared/components/SearchBar'
import { Toast } from '@/shared/components/Toast'
import { showToast } from '@/shared/lib/toast'
import { ToolCard } from '@/shared/components/workflow/ToolCard'
import { ToolNode } from '@/shared/components/workflow/ToolNode'
import { WorkflowMap } from '@/shared/components/workflow/WorkflowMap'
import { TopBar } from '@/shared/components/TopBar'
import figmaLogo from '@/assets/icons/tool/figma.svg'
import { BottomSheet } from '@/shared/components/BottomSheet'
import cameraIcon from '@/assets/icons/system/camera.svg'
import imageIcon from '@/assets/icons/system/image.svg'
import trashIcon from '@/assets/icons/system/trash.svg'
import { VerdictCard } from '@/shared/components/VerdictCard'
import { TabBar } from '@/shared/components/tab/TabBar'
import { TabMenu } from '@/shared/components/tab/TabMenu'
import { InfoPopup } from '@/shared/components/InfoPopup'
import { PendingCard } from '@/shared/components/PendingCard'
import { ListRow } from '@/shared/components/ListRow'

const TAB_ITEMS = [
  { id: 'my', label: '내 레시피', count: 5 },
  { id: 'saved', label: '저장한 레시피', count: 3 },
  { id: 'history', label: '실행 기록', count: 0 },
]
const MOCK_TOOLS = [
  { id: 1, name: 'Claude' },
  { id: 2, name: 'ChatGPT' },
  { id: 3, name: 'Gemini' },
  { id: 4, name: 'Notion' },
  { id: 5, name: 'Canva' },
  { id: 6, name: 'Perplexity' },
  { id: 7, name: 'Figma', logo: figmaLogo },
  { id: 8, name: 'Midjourney' },
]

// Toast 테스트용 임시 아이콘
const SuccessIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="10" cy="10" r="7.5" />
    <path d="m6.5 10 2.5 2.5 4.5-5" />
  </svg>
)

const ErrorIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="10" cy="10" r="7.5" />
    <path d="M10 6.5v4.5" />
    <circle cx="10" cy="13.5" r="0.7" fill="currentColor" stroke="none" />
  </svg>
)

const BOTTOM_SHEET_ITEMS = [
  {
    id: 1,
    label: '메뉴 항목',
    icon: <img src={cameraIcon} alt="" className="size-full" />,
    onClick: () => console.log('카메라'),
  },
  {
    id: 2,
    label: '메뉴 항목',
    icon: <img src={imageIcon} alt="" className="size-full" />,
    onClick: () => console.log('이미지'),
  },
  {
    id: 3,
    label: '메뉴 항목',
    icon: <img src={trashIcon} alt="" className="size-full" />,
    onClick: () => console.log('삭제'),
  },
]
const ComponentTestPage = () => {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [step, setStep] = useState(1)
  const totalSteps = 4

  const [keyword, setKeyword] = useState('')
  const [filledKeyword, setFilledKeyword] = useState('어떤 작업을 AI로 하고 싶나요?')
  const [submittedKeyword, setSubmittedKeyword] = useState('')
  const [activeTab, setActiveTab] = useState('my')
  const [selectedVerdict, setSelectedVerdict] = useState('success')

  return (
    <div className="flex flex-col gap-24px p-24px">
      {/* ==================== Button ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">Button</h3>

        {(['green', 'neutral'] as const).map((color) => (
          <div key={color} className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">{color}</h4>

            {(['solid', 'soft', 'outline'] as const).map((variant) => (
              <div key={variant} className="flex flex-wrap items-center gap-16px">
                {(['sm', 'md', 'lg'] as const).map((size) => (
                  <Button key={size} color={color} variant={variant} size={size}>
                    버튼
                  </Button>
                ))}
              </div>
            ))}
          </div>
        ))}

        <h4 className="text-body-md-bold">accent</h4>

        <div className="flex flex-wrap items-center gap-16px">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Button key={size} color="accent" size={size}>
              버튼
            </Button>
          ))}
        </div>

        <h4 className="text-body-md-bold">Button States</h4>

        <div className="flex flex-wrap items-center gap-16px">
          <Button disabled>비활성화</Button>
          <Button isLoading>로딩 중</Button>
        </div>

        <Button fullWidth>전체 너비</Button>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== ButtonArea ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">ButtonArea</h3>

        <div className="grid grid-cols-1 gap-24px md:grid-cols-2">
          <div className="flex flex-col gap-24px">
            <h4 className="text-body-md-bold">Single</h4>

            <ButtonArea layout="single">
              <Button size="lg">버튼</Button>
            </ButtonArea>

            <h4 className="text-body-md-bold">Ratio</h4>

            <ButtonArea layout="ratio">
              <Button size="lg" variant="soft">
                버튼
              </Button>
              <Button size="lg">버튼</Button>
            </ButtonArea>

            <ButtonArea layout="ratio">
              <Button size="lg" color="neutral" variant="soft">
                버튼
              </Button>
              <Button size="lg">버튼</Button>
            </ButtonArea>

            <h4 className="text-body-md-bold">Equal</h4>

            <ButtonArea layout="equal">
              <Button size="lg" variant="soft">
                버튼
              </Button>
              <Button size="lg">버튼</Button>
            </ButtonArea>

            <ButtonArea layout="equal">
              <Button size="lg" color="neutral" variant="soft">
                버튼
              </Button>
              <Button size="lg">버튼</Button>
            </ButtonArea>
          </div>

          <div className="flex flex-col gap-24px">
            <h4 className="text-body-md-bold">Stack</h4>

            <ButtonArea layout="stack">
              <Button size="lg">버튼</Button>
              <Button size="lg" color="neutral" variant="soft">
                버튼
              </Button>
            </ButtonArea>

            <ButtonArea layout="stack">
              <Button size="lg">버튼</Button>
              <Button size="lg" variant="soft">
                버튼
              </Button>
            </ButtonArea>
          </div>
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== ProgressBar ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">ProgressBar</h3>

        {/* 색상 및 사이즈 테스트 */}
        <div className="grid grid-cols-1 gap-24px md:grid-cols-2">
          {(['primary', 'system'] as const).map((color) => (
            <div key={color} className="flex flex-col gap-24px">
              {(['sm', 'md'] as const).map((size) => (
                <div key={size} className="flex flex-col gap-16px">
                  <h4 className="text-body-md-bold">
                    {color} / {size}
                  </h4>

                  {Array.from({ length: 10 }, (_, i) => (
                    <ProgressBar key={i} value={(i + 1) * 10} color={color} size={size} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        <hr className="border-neutral-200" />

        {/* 진행률 텍스트 테스트 */}
        <h4 className="text-body-md-bold">ProgressBar Label</h4>

        <div className="flex flex-col gap-24px">
          <ProgressBar value={40} label="percentage" labelPosition="top" />

          <ProgressBar value={60} label="percentage" labelPosition="bottom" size="sm" />

          <ProgressBar value={1} max={4} label="step" labelPosition="top" />

          <ProgressBar value={3} max={4} label="step" labelPosition="bottom" color="system" />
        </div>

        <hr className="border-neutral-200" />

        {/* 실제 상태 연동 및 애니메이션 테스트 */}
        <h4 className="text-body-md-bold">ProgressBar Animation</h4>

        <div className="flex flex-col gap-24px">
          <ProgressBar value={step} max={totalSteps} label="step" labelPosition="top" />

          <ProgressBar
            value={step}
            max={totalSteps}
            label="percentage"
            labelPosition="bottom"
            color="system"
            size="sm"
          />

          <div className="flex flex-wrap gap-8px">
            <Button
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
            >
              이전
            </Button>

            <Button
              disabled={step === totalSteps}
              onClick={() => setStep((prev) => Math.min(totalSteps, prev + 1))}
            >
              다음
            </Button>

            <Button color="neutral" variant="soft" onClick={() => setStep(0)}>
              초기화
            </Button>
          </div>
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== SearchBar ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">SearchBar</h3>

        <div className="grid grid-cols-1 gap-24px md:grid-cols-2">
          {/* 기본 입력 상태 */}
          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Placeholder</h4>

            <SearchBar value={keyword} onChange={setKeyword} onSearch={setSubmittedKeyword} />
          </div>

          {/* 입력값이 있는 상태 */}
          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Filled</h4>

            <SearchBar
              value={filledKeyword}
              onChange={setFilledKeyword}
              onSearch={setSubmittedKeyword}
            />
          </div>

          {/* 사용자 지정 Placeholder */}
          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Custom Placeholder</h4>

            <SearchBar
              value={keyword}
              onChange={setKeyword}
              onSearch={setSubmittedKeyword}
              placeholder="레시피를 검색해 보세요."
            />
          </div>

          {/* 비활성화 상태 */}
          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Disabled</h4>

            <SearchBar value="" onChange={setKeyword} disabled />
          </div>
        </div>

        <hr className="border-neutral-200" />

        {/* 실제 검색 이벤트 테스트 */}
        <h4 className="text-body-md-bold">SearchBar Interaction</h4>

        <SearchBar value={keyword} onChange={setKeyword} onSearch={setSubmittedKeyword} />

        <div className="flex flex-col gap-8px">
          <p className="text-body-md-medium">현재 입력값: {keyword || '(없음)'}</p>

          <p className="text-body-md-medium">검색 실행값: {submittedKeyword || '(없음)'}</p>
        </div>

        <div className="flex flex-wrap gap-8px">
          <Button
            color="neutral"
            variant="soft"
            onClick={() => {
              setKeyword('')
              setSubmittedKeyword('')
            }}
          >
            초기화
          </Button>
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== Toast ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">Toast</h3>

        {/* 색상 및 형태 테스트 */}
        <div className="grid grid-cols-1 gap-24px md:grid-cols-2">
          {(['light', 'dark'] as const).map((color) => (
            <div key={color} className="flex flex-col gap-24px">
              <h4 className="text-body-md-bold">{color}</h4>

              {(['pill', 'rounded'] as const).map((shape) => (
                <div key={shape} className="flex flex-col gap-16px">
                  <h4 className="text-body-sm-medium">
                    {color} / {shape}
                  </h4>

                  <Toast
                    message="저장하지 못했어요"
                    color={color}
                    shape={shape}
                    icon={<ErrorIcon />}
                    action={{
                      label: '다시 시도',
                      onClick: () => console.log('다시 시도'),
                    }}
                  />

                  <Toast
                    message="보관함에 저장했어요"
                    color={color}
                    shape={shape}
                    icon={<SuccessIcon />}
                    action={{
                      label: '보기',
                      onClick: () => console.log('보기'),
                    }}
                  />

                  <Toast
                    message="보관함에 저장했어요"
                    color={color}
                    shape={shape}
                    icon={<SuccessIcon />}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <hr className="border-neutral-200" />

        {/* 아이콘 유무 테스트 */}
        <h4 className="text-body-md-bold">Toast Icon</h4>

        <div className="flex flex-wrap items-center gap-16px">
          <Toast message="보관함에 저장했어요" icon={<SuccessIcon />} />

          <Toast message="보관함에 저장했어요" />
        </div>

        <hr className="border-neutral-200" />

        {/* 실제 Toast 호출 테스트 */}
        <h4 className="text-body-md-bold">Toast Interaction</h4>

        <div className="flex flex-wrap gap-8px">
          <Button
            onClick={() =>
              showToast({
                message: '보관함에 저장했어요',
                icon: <SuccessIcon />,
              })
            }
          >
            저장 성공
          </Button>

          <Button
            color="accent"
            onClick={() =>
              showToast({
                message: '저장하지 못했어요',
                icon: <ErrorIcon />,
                action: {
                  label: '다시 시도',
                  onClick: () =>
                    showToast({
                      message: '보관함에 저장했어요',
                      icon: <SuccessIcon />,
                    }),
                },
              })
            }
          >
            저장 실패
          </Button>

          <Button
            color="neutral"
            onClick={() =>
              showToast({
                message: '보관함에 저장했어요',
                color: 'dark',
                shape: 'rounded',
                icon: <SuccessIcon />,
              })
            }
          >
            Dark Toast
          </Button>

          <Button
            variant="outline"
            onClick={() =>
              showToast({
                message: '5초 동안 표시되는 토스트',
                icon: <SuccessIcon />,
                duration: 5000,
              })
            }
          >
            5초 노출
          </Button>
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== ToolNode ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">ToolNode</h3>

        <div className="flex flex-wrap items-start gap-24px">
          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Large</h4>
            <ToolNode name="Name" size="lg" />
            <ToolNode name="Figma" logo={figmaLogo} size="lg" />
          </div>

          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Small</h4>
            <ToolNode name="Name" size="sm" />
            <ToolNode name="Figma" logo={figmaLogo} size="sm" />
          </div>
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== WorkflowMap ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">WorkflowMap</h3>

        {(['lg', 'sm'] as const).map((size) => (
          <div key={size} className="flex flex-col gap-24px">
            <h4 className="text-body-md-bold">Size / {size}</h4>

            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="flex flex-col gap-8px">
                <h4 className="text-body-sm-medium">Tools = {index + 1}</h4>

                <WorkflowMap tools={MOCK_TOOLS.slice(0, index + 1)} size={size} />
              </div>
            ))}
          </div>
        ))}

        <hr className="border-neutral-200" />

        {/* 부모 영역 너비에 따른 반응형 테스트 */}
        <h4 className="text-body-md-bold">WorkflowMap Responsive</h4>

        <div className="flex flex-col gap-24px">
          <div className="w-full max-w-88 border border-neutral-200 p-8px">
            <p className="mb-16px text-caption">352px Container</p>

            <WorkflowMap tools={MOCK_TOOLS} />
          </div>

          <div className="w-full max-w-70 border border-neutral-200 p-8px">
            <p className="mb-16px text-caption">280px Container</p>

            <WorkflowMap tools={MOCK_TOOLS} />
          </div>

          <div className="w-full max-w-45 border border-neutral-200 p-8px">
            <p className="mb-16px text-caption">180px Container</p>

            <WorkflowMap tools={MOCK_TOOLS} />
          </div>
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== ToolCard ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">ToolCard</h3>

        <h4 className="text-body-md-bold">Default</h4>

        <ToolCard name="Figma" logo={figmaLogo} pricing="무료 가능" purpose="UI 디자인" />

        <div className="flex flex-wrap gap-16px">
          <ToolCard name="Claude" pricing="무료 가능·유료 권장" purpose="텍스트·리서치" />

          <ToolCard name="ChatGPT" pricing="무료 가능" purpose="텍스트·코딩" />

          <ToolCard name="Midjourney" pricing="유료" purpose="이미지 생성" />
        </div>

        <hr className="border-neutral-200" />

        <h4 className="text-body-md-bold">Long Text</h4>

        <ToolCard
          name="Perplexity AI"
          pricing="무료 가능·유료 플랜 권장"
          purpose="텍스트·리서치·정보 검색"
        />

        <hr className="border-neutral-200" />

        <h4 className="text-body-md-bold">ToolCard Responsive</h4>

        <div className="flex flex-col gap-24px">
          {[260, 200, 160].map((width) => (
            <div key={width} className="w-full" style={{ maxWidth: width }}>
              <p className="mb-8px text-caption">{width}px Container</p>

              <ToolCard name="Claude" pricing="무료 가능·유료 권장" purpose="텍스트·리서치" />
            </div>
          ))}
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== TopBar ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">TopBar</h3>

        <div className="flex w-full max-w-97.5 flex-col gap-16px">
          <h4 className="text-body-md-bold">Back</h4>

          <TopBar type="back" title="제목" onBack={() => console.log('뒤로가기')} />

          <h4 className="text-body-md-bold">Detail</h4>

          <TopBar
            type="detail"
            title="제목"
            isBookmarked={isBookmarked}
            onBack={() => console.log('뒤로가기')}
            onBookmark={() => setIsBookmarked((prev) => !prev)}
            onShare={() => console.log('공유')}
            onMore={() => console.log('더보기')}
          />

          <h4 className="text-body-md-bold">Center</h4>

          <TopBar type="center" title="제목" onBack={() => console.log('뒤로가기')} />

          <h4 className="text-body-md-bold">Long Title</h4>

          <TopBar
            type="detail"
            title="제목이 길어지는 경우 말줄임 처리 테스트"
            onBack={() => console.log('뒤로가기')}
            onBookmark={() => setIsBookmarked((prev) => !prev)}
            onShare={() => console.log('공유')}
            onMore={() => console.log('더보기')}
          />
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== BottomSheet ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">BottomSheet</h3>

        <div className="flex w-full max-w-97.5 flex-col gap-24px">
          <h4 className="text-body-md-bold">Icon Left</h4>

          <BottomSheet
            type="menu"
            iconPosition="left"
            title="시트 제목"
            description="jpg·png, 10MB까지 업로드 가능"
            items={BOTTOM_SHEET_ITEMS}
          />

          <h4 className="text-body-md-bold">Icon Right</h4>

          <BottomSheet
            type="menu"
            iconPosition="right"
            title="시트 제목"
            description="jpg·png, 10MB까지 업로드 가능"
            items={BOTTOM_SHEET_ITEMS}
          />

          <h4 className="text-body-md-bold">No Icon</h4>

          <BottomSheet
            type="menu"
            iconPosition="none"
            title="시트 제목"
            description="jpg·png, 10MB까지 업로드 가능"
            items={BOTTOM_SHEET_ITEMS}
          />

          <h4 className="text-body-md-bold">Action</h4>

          <BottomSheet
            type="action"
            title="시트 제목"
            description="설명 문구를 한두 줄로 적어요"
            secondaryAction={{
              label: '버튼',
              onClick: () => console.log('취소'),
            }}
            primaryAction={{
              label: '버튼',
              onClick: () => console.log('확인'),
            }}
          />

          <h4 className="text-body-md-bold">Two Items</h4>

          <BottomSheet
            type="menu"
            iconPosition="left"
            title="시트 제목"
            items={BOTTOM_SHEET_ITEMS.slice(0, 2)}
          />
        </div>
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== Tab ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">Tab</h3>

        <h4 className="text-body-md-bold">TabMenu</h4>

        <div className="flex flex-wrap gap-16px">
          <TabMenu label="내 레시피" count={5} selected onClick={() => console.log('Selected')} />

          <TabMenu label="내 레시피" count={5} onClick={() => console.log('Unselected')} />

          <TabMenu label="내 레시피" onClick={() => console.log('No Count')} />
        </div>

        <h4 className="text-body-md-bold">TabBar</h4>

        <div className="w-full max-w-97.5">
          <TabBar items={TAB_ITEMS} value={activeTab} onChange={setActiveTab} />
        </div>

        <p className="text-caption">선택된 탭: {activeTab}</p>

        <h4 className="text-body-md-bold">TabBar Responsive</h4>

        {[390, 320, 260].map((width) => (
          <div key={width} className="w-full" style={{ maxWidth: width }}>
            <p className="mb-8px text-caption">{width}px Container</p>

            <TabBar items={TAB_ITEMS} value={activeTab} onChange={setActiveTab} />
          </div>
        ))}
      </section>

      <hr className="border-neutral-200" />

      {/* ==================== InfoPopup ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">InfoPopup</h3>

        <h4 className="text-body-md-bold">Default</h4>

        <InfoPopup title="설명 제목" description={'설명 한 줄\n설명 한 줄'} />

        <h4 className="text-body-md-bold">Four Lines</h4>

        <InfoPopup
          title="설명 제목"
          description={'설명 첫 번째 줄\n설명 두 번째 줄\n설명 세 번째 줄\n설명 네 번째 줄'}
        />

        <h4 className="text-body-md-bold">Long Text</h4>

        <InfoPopup
          title="레시피 검증 기준"
          description={
            '성공 기록이 일정 기준 이상인 레시피에 검증 배지가 표시됩니다.\n성공률에 따라 검증 상태가 변경될 수 있습니다.'
          }
        />

        <h4 className="text-body-md-bold">Responsive</h4>

        <div className="w-full max-w-60">
          <InfoPopup
            title="설명 제목"
            description={'화면 너비가 좁아지는 경우의 줄바꿈 테스트입니다.\n설명 한 줄'}
          />
        </div>
      </section>
      <hr className="border-neutral-200" />

      {/* ==================== VerdictCard ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">VerdictCard</h3>

        <div className="flex w-full max-w-[350px] flex-col gap-12px">
          <h4 className="text-body-md-bold">Default</h4>

          <VerdictCard
            title="원본 그대로 성공"
            description="레시피대로 해서 원하는 결과가 나왔어요"
            onClick={() => console.log('선택')}
          />

          <h4 className="text-body-md-bold">Selected</h4>

          <VerdictCard
            title="원본 그대로 성공"
            description="레시피대로 해서 원하는 결과가 나왔어요"
            selected
            onClick={() => console.log('선택')}
          />

          <h4 className="text-body-md-bold">Interactive</h4>

          <VerdictCard
            title="원본 그대로 성공"
            description="레시피대로 해서 원하는 결과가 나왔어요"
            selected={selectedVerdict === 'success'}
            onClick={() => setSelectedVerdict('success')}
          />

          <VerdictCard
            title="수정 후 성공"
            description="일부 내용을 수정해서 원하는 결과가 나왔어요"
            selected={selectedVerdict === 'modified'}
            onClick={() => setSelectedVerdict('modified')}
          />

          <VerdictCard
            title="실패"
            description="원하는 결과가 나오지 않았어요"
            selected={selectedVerdict === 'failure'}
            onClick={() => setSelectedVerdict('failure')}
          />

          <h4 className="text-body-md-bold">Disabled</h4>

          <VerdictCard
            title="원본 그대로 성공"
            description="레시피대로 해서 원하는 결과가 나왔어요"
            disabled
            onClick={() => console.log('선택')}
          />

          <h4 className="text-body-md-bold">Responsive</h4>

          <div className="w-full max-w-60">
            <VerdictCard
              title="원본 그대로 성공"
              description="레시피대로 해서 원하는 결과가 나왔어요"
              onClick={() => console.log('선택')}
            />
          </div>
        </div>
      </section>
      <hr className="border-neutral-200" />

      {/* ==================== PendingCard ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">PendingCard</h3>

        <h4 className="text-body-md-bold">Default</h4>

        <div className="w-full max-w-48">
          <PendingCard title="영문 초록을 국문 요약으로 다듬기" currentCount={1} />
        </div>

        <h4 className="text-body-md-bold">Progress</h4>

        <div className="flex flex-wrap gap-12px">
          {[0, 2, 4].map((count) => (
            <div key={count} className="w-full max-w-48">
              <PendingCard title="영문 초록을 국문 요약으로 다듬기" currentCount={count} />
            </div>
          ))}
        </div>

        <h4 className="text-body-md-bold">Long Title</h4>

        <div className="w-full max-w-48">
          <PendingCard
            title="AI를 활용하여 긴 영문 논문 초록을 이해하기 쉬운 국문 요약으로 다듬기"
            currentCount={3}
          />
        </div>

        <h4 className="text-body-md-bold">Responsive</h4>

        <div className="w-full max-w-40">
          <PendingCard title="영문 초록을 국문 요약으로 다듬기" currentCount={1} />
        </div>
      </section>
      <hr className="border-neutral-200" />

      {/* ==================== ListRow ==================== */}

      <section className="flex flex-col gap-24px">
        <h3 className="text-h3">ListRow</h3>

        <h4 className="text-body-md-bold">Default</h4>

        <div className="w-full max-w-97.5">
          <ListRow label="메뉴" onClick={() => console.log('메뉴 클릭')} />
        </div>

        <h4 className="text-body-md-bold">Multiple Rows</h4>

        <div className="w-full max-w-97.5">
          <ListRow label="프로필 수정" onClick={() => console.log('프로필 수정')} />

          <ListRow label="알림 설정" onClick={() => console.log('알림 설정')} />

          <ListRow label="서비스 이용약관" onClick={() => console.log('이용약관')} />
        </div>

        <h4 className="text-body-md-bold">Disabled</h4>

        <ListRow label="메뉴" disabled onClick={() => console.log('메뉴 클릭')} />

        <h4 className="text-body-md-bold">Responsive</h4>

        <div className="w-full max-w-60">
          <ListRow
            label="텍스트가 매우 긴 메뉴 항목입니다"
            onClick={() => console.log('메뉴 클릭')}
          />
        </div>
      </section>
    </div>
  )
}

export default ComponentTestPage
