import { ensureBasenameTrailingSlash } from './ensureBasenameTrailingSlash';

describe('The Basename Trailing Slash', () => {
  it('redirects when the path equals the basename without a trailing slash', () => {
    expect(
      ensureBasenameTrailingSlash('/fitness-gustavo-dominguez-pfy2202', '/fitness-gustavo-dominguez-pfy2202')
    ).toBe('/fitness-gustavo-dominguez-pfy2202/');
  });

  it('keeps search and hash when redirecting', () => {
    expect(
      ensureBasenameTrailingSlash(
        '/fitness-gustavo-dominguez-pfy2202',
        '/fitness-gustavo-dominguez-pfy2202',
        '?x=1',
        '#top'
      )
    ).toBe('/fitness-gustavo-dominguez-pfy2202/?x=1#top');
  });

  it('does nothing when the path already has a trailing slash', () => {
    expect(
      ensureBasenameTrailingSlash('/fitness-gustavo-dominguez-pfy2202', '/fitness-gustavo-dominguez-pfy2202/')
    ).toBeNull();
  });

  it('does nothing on nested paths or at the site root', () => {
    expect(
      ensureBasenameTrailingSlash(
        '/fitness-gustavo-dominguez-pfy2202',
        '/fitness-gustavo-dominguez-pfy2202/entrenamientos'
      )
    ).toBeNull();
    expect(ensureBasenameTrailingSlash('/', '/')).toBeNull();
  });
});
