import { useState } from 'react'
import { Button } from '@/shared/components/button/Button'
import { ButtonArea } from '@/shared/components/button/ButtonArea'
import { ProgressBar } from '@/shared/components/ProgressBar'
import { SearchBar } from '@/shared/components/SearchBar'
import { Toast } from '@/shared/components/Toast'
import { showToast } from '@/shared/lib/toast'

import { ToolNode } from '@/shared/components/workflow/ToolNode'
import { WorkflowMap } from '@/shared/components/workflow/WorkflowMap'

const MOCK_TOOLS = [
  { id: 1, name: 'Claude' },
  { id: 2, name: 'ChatGPT' },
  { id: 3, name: 'Gemini' },
  { id: 4, name: 'Notion' },
  { id: 5, name: 'Canva' },
  { id: 6, name: 'Perplexity' },
  { id: 7, name: 'Figma' },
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

const ComponentTestPage = () => {
  const [step, setStep] = useState(1)
  const totalSteps = 4

  const [keyword, setKeyword] = useState('')
  const [filledKeyword, setFilledKeyword] = useState('어떤 작업을 AI로 하고 싶나요?')
  const [submittedKeyword, setSubmittedKeyword] = useState('')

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
          </div>

          <div className="flex flex-col gap-16px">
            <h4 className="text-body-md-bold">Small</h4>
            <ToolNode name="Name" size="sm" />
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
    </div>
  )
}

export default ComponentTestPage
