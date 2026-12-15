import { groq } from 'next-sanity'

// @sanity-typegen-ignore
export const HERO_COVER_QUERY = groq`
	_type == 'hero.cover' => {
		image{
			...,
			asset->{
				...,
				metadata
			},
			mobile{
				...,
				asset->{
					...,
					metadata
				}
			}
		},
		content[]{
			...,
			_type == 'image' => {
				...,
				asset->{
					...,
					metadata
				}
			}
		}
	}
`
