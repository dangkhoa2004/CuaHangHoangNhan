import { collections as fallbackCollections, posts as fallbackPosts, products as fallbackProducts, projects as fallbackProjects, questions as fallbackQuestions, hero } from '../data';
import type { CollectionItem, PostItem, ProductItem, ProjectItem, QuestionItem } from '../types';

const fallbackCollectionImages = fallbackCollections;
export interface HomeContent { hero: typeof hero; collections: CollectionItem[]; products: ProductItem[]; projects: ProjectItem[]; posts: PostItem[]; questions: QuestionItem[] }

export async function fetchHomeContent(): Promise<HomeContent> {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/public/home`);
    if (!response.ok) throw new Error('API unavailable');
    const content = await response.json();
    return {
      hero,
      collections: content.collections?.length ? content.collections.map((item:any,index:number)=>({...fallbackCollectionImages[index%fallbackCollectionImages.length],...item,title:item.name||item.title,image:content.media?.find((asset:any)=>asset.id===item.bannerMediaId)?.urlPath||fallbackCollectionImages[index%fallbackCollectionImages.length].image})) : fallbackCollections,
      products: content.products?.length ? content.products.map((item:any,index:number)=>({...fallbackProducts[index%fallbackProducts.length],...item,image:item.coverUrl||fallbackProducts[index%fallbackProducts.length].image})) : fallbackProducts,
      projects: content.projects?.length ? content.projects.map((item:any,index:number)=>({...fallbackProjects[index%fallbackProjects.length],...item,image:item.coverUrl||fallbackProjects[index%fallbackProjects.length].image})) : fallbackProjects.map((item,index)=>({...item,slug:['sanctuary-vung-tau','the-leaf-da-lat','biet-thu-can-gio'][index]})),
      posts: content.posts?.length ? content.posts.map((item:any,index:number)=>({...fallbackPosts[index%fallbackPosts.length],...item,image:item.coverUrl||fallbackPosts[index%fallbackPosts.length].image})) : fallbackPosts,
      questions: content.qa?.length ? content.qa.map((item:any)=>({question:item.question,answer:item.answer})) : fallbackQuestions.map(([question,answer])=>({question,answer})),
    };
  } catch {
    return { hero, collections:fallbackCollections, products:fallbackProducts, projects:fallbackProjects.map((item,index)=>({...item,slug:['sanctuary-vung-tau','the-leaf-da-lat','biet-thu-can-gio'][index]})), posts:fallbackPosts, questions:fallbackQuestions.map(([question,answer])=>({question,answer})) };
  }
}

export async function fetchOrFallback<T>(path:string,fallback:T):Promise<T>{try{const res=await fetch(`${import.meta.env.VITE_API_URL||''}${path}`);if(!res.ok)throw new Error();return await res.json() as T}catch{return fallback}}
