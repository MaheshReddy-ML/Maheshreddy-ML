import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Readme from '../components/github/Readme'
import { PageIntro } from '../components/PageIntro'
import { projects, repoUrl } from '../data'
import { fallback, getCatalog, getDetail, type RepoDetail } from '../lib/github/client'
import type { Project } from '../lib/projects/normalize'
import { wrap } from '../site'
import NotFound from './NotFound'

function findRepo(repos: Project[], name: string) {
  const canonical = name.replace(/^Sign_language_detecttion$/i, 'Sign_language_detection')
  return repos.find((repo) => repo.name.toLowerCase() === canonical.toLowerCase())
}

function RepositoryContent({ name }: { name: string }) {
  const [repo, setRepo] = useState(() => findRepo(fallback().projects, name))
  const [detail, setDetail] = useState<RepoDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function load() {
      const { projects } = await getCatalog()
      const found = findRepo(projects, name) ?? findRepo(fallback().projects, name)
      if (!active) return
      setRepo(found)
      const data = found ? await getDetail(found.name) : null
      if (active) {
        setDetail(data)
        setLoading(false)
      }
    }
    void load()
    return () => { active = false }
  }, [name])

  if (!repo) return loading ? <p className={`${wrap} py-32`} role="status">Opening repository…</p> : <NotFound />
  const project = projects.find(({ repo: url }) => url.toLowerCase() === repo.html_url.toLowerCase())
  const repoLink = repoUrl(repo.name)
  const pastFork = repo.fork && repoLink !== repo.html_url
  const action = 'border border-line px-4 py-2 hover:border-accent hover:text-accent'

  return (
    <>
      <PageIntro n="R" label={pastFork ? 'Past contribution' : 'Repository'} title={project?.name ?? repo.name.replace(/[-_]/g, ' ')} intro={repo.summary}>
        <div className="mt-6 flex flex-wrap gap-2 text-sm">
          <a className={action} href={repoLink} target="_blank" rel="noreferrer">{pastFork ? 'View merged PR' : 'Open on GitHub'}</a>
          {project && <Link className={action} to={`/lab/${project.slug}`}>Case study</Link>}
          {repo.homepage && <a className={action} href={repo.homepage} target="_blank" rel="noreferrer">Project homepage</a>}
          <Link className={action} to="/repositories">All repositories</Link>
        </div>
        <p className="mt-4 font-mono text-xs text-muted">
          {[repo.language, repo.fork && 'Fork', `${repo.stargazers_count} stars`, `${repo.forks_count} forks`, `Last push ${repo.pushed_at.slice(0, 10)}`].filter(Boolean).join(' · ')}
        </p>
      </PageIntro>
      {!pastFork && <div className={`${wrap} grid gap-12 border-t border-line py-20 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]`}>
        <section className="min-w-0">
          <h2 className="vf mb-5 text-[32px]">README</h2>
          {loading ? <p role="status">Loading repository details…</p> : detail?.readme ? (
            <>
              <p className="mb-5 text-sm text-muted">
                {detail.source === 'live' ? 'GitHub' : 'Saved copy'} · <a className="underline" href={detail.readme.html_url} target="_blank" rel="noreferrer">View full README</a>
              </p>
              <Readme text={detail.readme.text} repo={repo.name} branch={repo.default_branch} path={detail.readme.path} />
            </>
          ) : <p>No README is available here.</p>}
        </section>
        <div className="space-y-10">
          <section>
            <h2 className="vf mb-5 text-[32px]">Recent commits</h2>
            {loading ? <p>Loading recent commits…</p> : detail?.commits.length ? (
              <ul className="space-y-3">
                {detail.commits.map(({ sha, commit, html_url }) => (
                  <li key={sha}>
                    <a className="block break-words hover:text-accent" href={html_url} target="_blank" rel="noreferrer">{commit.message.split('\n')[0]}</a>
                    <span className="font-mono text-xs text-muted">{sha.slice(0, 7)} · {commit.committer.date.slice(0, 10)}</span>
                  </li>
                ))}
              </ul>
            ) : <p>Recent commits are unavailable.</p>}
          </section>
          <section>
            <h2 className="vf mb-5 text-[32px]">Contributors</h2>
            {loading ? <p>Loading contributors…</p> : detail?.contributors.length ? (
              <ul className="space-y-3">
                {detail.contributors.map(({ login, html_url, contributions }) => (
                  <li key={login}><a className="hover:text-accent" href={html_url} target="_blank" rel="noreferrer">@{login} · {contributions} contributions</a></li>
                ))}
              </ul>
            ) : <p>Contributor information is unavailable.</p>}
          </section>
        </div>
      </div>}
    </>
  )
}

export default function Repository() {
  const { name = '' } = useParams()
  return <RepositoryContent key={name} name={name} />
}
