declare module 'react' {
	interface CSSProperties extends React.CSSProperties {
		[key: `--${string}`]: string | number | undefined
	}
}

declare global {
	type RouteParams<T extends string> =
		T extends `${string}/[[...${infer P}]]${string}` ? { [K in P]?: string[] } :
		T extends `${string}/[...${infer P}]${string}` ? { [K in P]: string[] } :
		T extends `${string}/[${infer P}]${string}` ? { [K in P]: string } :
		Record<string, never>

	type PageProps<T extends string = string> = {
		params: Promise<RouteParams<T>>
		searchParams?: Promise<Record<string, string | string[] | undefined>>
	}
}

export {}
