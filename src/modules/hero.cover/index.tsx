import { PortableText, stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import CustomHTML from '@/modules/custom-html'
import type { HeroCover } from '@/sanity/types'
import CTAList from '@/ui/cta-list'
import Eyebrow from '@/ui/eyebrow'
import Img, { Source } from '@/ui/img'

type Props = HeroCover & { videoUrl?: string }

export default function ({
	eyebrow,
	content = [],
	ctas,
	image: imageProp,
	videoUrl,
	textAlign: ta = 'center',
	verticalAlign: va = 'bottom',
	...props
}: Props) {
	const textAlign = stegaClean(ta)
	const verticalAlign = stegaClean(va)
	const url = stegaClean(videoUrl)

	// Use the dedicated image field, or fall back to the first image block in content
	const contentImage = content.find((b: any) => b._type === 'image') as any
	const image = imageProp?.asset ? imageProp : (contentImage ?? imageProp)

	const opacity = Number(stegaClean(image?.opacity)) ?? 1
	const hasImage = !!(image as any)?.asset
	const hasVideo = !!url

	// Text-only content blocks (strip image blocks — they are used as background)
	const textContent = content.filter((b: any) => b._type !== 'image')

	return (
		<Module
			className={cn(
				'relative grid grid-rows-[1fr] min-h-[90svh]',
				{
					'justify-start text-left': textAlign === 'left',
					'justify-center text-center': textAlign === 'center',
					'justify-end text-right': textAlign === 'right',
				},
				!hasImage && !hasVideo && 'bg-forest text-white',
			)}
			{...props}
		>
			{/* Video background */}
			{hasVideo && (
				<video
					className="pointer-events-none absolute inset-0 size-full object-cover motion-reduce:hidden"
					autoPlay
					muted
					loop
					playsInline
					aria-hidden
				>
					<source src={url} type="video/mp4" />
				</video>
			)}

			{/* Image background */}
			{hasImage && (
				<picture className={cn('contents', hasVideo && 'motion-safe:hidden')}>
					<Source image={(image as any).mobile} width={1000} />
					<Img
						image={image}
						width={1920}
						className="pointer-events-none absolute inset-0 size-full object-cover"
						style={{ opacity }}
						alt={(image as any)?.alt ?? ''}
						draggable={false}
					/>
				</picture>
			)}

			{/* Gradient overlay */}
			{(hasImage || hasVideo) && (
				<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/40 to-transparent" />
			)}

			<div
				className={cn(
					'section relative z-1 text-white',
					{
						'self-start pt-16': verticalAlign === 'top',
						'self-center': verticalAlign === 'center',
						'self-end pb-8': verticalAlign === 'bottom',
					},
				)}
			>
				<header
					className={cn(
						'prose max-w-2xl',
						textAlign === 'center' && 'mx-auto',
						textAlign === 'right' && 'ml-auto',
					)}
				>
					{eyebrow && (
						<Eyebrow value={eyebrow} className="text-gold mb-4" />
					)}
					<PortableText
						value={textContent}
						components={{
							block: {
								h1: ({ children }) => (
									<h1 className="h0 mb-4 text-balance">{children}</h1>
								),
								normal: ({ children }) => (
									<p className="text-lg leading-relaxed opacity-85">{children}</p>
								),
							},
							types: {
								'custom-html': ({ value }) => <CustomHTML {...value} />,
							},
						}}
					/>
					<CTAList
						ctas={ctas}
						className={cn('mt-8 max-sm:*:w-full', {
							'justify-start': textAlign === 'left',
							'justify-center': textAlign === 'center',
							'justify-end': textAlign === 'right',
						})}
					/>
				</header>
			</div>
		</Module>
	)
}
