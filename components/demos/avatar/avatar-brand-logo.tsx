import * as Avatar from '@/components/ui/avatar';
import { assetPath } from '@/lib/shared';

export default function AvatarBrandLogo() {
  return (
    <div className='flex w-full max-w-96 flex-wrap items-center justify-center gap-6'>
      <Avatar.Root>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='72'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='64'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='56'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='48'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='40'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='32'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='24'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='20'>
        <Avatar.Image src={assetPath('/images/avatar/memoji/emma.png')} />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src={assetPath('/images/logo/solaris.svg')} />
        </Avatar.Indicator>
      </Avatar.Root>
    </div>
  );
}

export const code = `import * as Avatar from '@/components/ui/avatar';

export function AvatarBrandLogo() {
  return (
    <div className='flex w-full max-w-96 flex-wrap items-center justify-center gap-6'>
      <Avatar.Root>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='72'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='64'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='56'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='48'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='40'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='32'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='24'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>

      <Avatar.Root size='20'>
        <Avatar.Image src='/images/avatar/memoji/emma.png' />
        <Avatar.Indicator position='bottom'>
          <Avatar.BrandLogo src='/images/logo/solaris.svg' />
        </Avatar.Indicator>
      </Avatar.Root>
    </div>
  );
}
`;
