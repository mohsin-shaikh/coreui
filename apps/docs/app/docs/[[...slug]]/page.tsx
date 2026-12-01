import { getPageImageUrl, source } from '@/lib/source';
import { assetPath } from '@/lib/shared';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound, redirect } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { DocsPageLinks } from '@/components/docs-page-header';
import { docsPageLinks } from '@/lib/docs-page-links';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';

const defaultDocsPath = '/docs/v1/introduction';

const versionIndexRedirects: Record<string, string> = {
  'v1': '/docs/v1/introduction',
  v2: '/docs/v2/introduction',
};

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  if (!params.slug?.length) redirect(defaultDocsPath);

  if (params.slug[0] === 'v0.1') {
    redirect(`/docs/v1/${params.slug.slice(1).join('/') || 'introduction'}`);
  }

  if (params.slug.length === 1) {
    const destination = versionIndexRedirects[params.slug[0]];
    if (destination) redirect(destination);
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const links = docsPageLinks[page.url] ?? [];

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      {page.data.description ? (
        <DocsDescription>{page.data.description}</DocsDescription>
      ) : null}
      <DocsPageLinks links={links} />
      <hr className="border-fd-border" />
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  const pages = source.generateParams();
  const legacyPages = pages
    .filter(({ slug }) => slug?.[0] === 'v1')
    .map(({ slug }) => ({ slug: ['v0.1', ...slug!.slice(1)] }));
  return [{ slug: [] }, ...pages, ...legacyPages];
}

export async function generateMetadata(
  props: PageProps<'/docs/[[...slug]]'>,
): Promise<Metadata> {
  const params = await props.params;
  if (!params.slug?.length || params.slug[0] === 'v0.1') return {};

  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      // Next resolves this against metadataBase (the origin) without adding
      // basePath, so add it here or Pages serves the image from the wrong path.
      images: assetPath(getPageImageUrl(page).url),
    },
  };
}
