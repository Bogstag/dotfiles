# shellcheck shell=bash

[[ -f "$HOME/.vite-plus/env" ]] && source "$HOME/.vite-plus/env"

export BAT_THEME=Dracula

# Skip if HOME is set
# if [[ -n "${HOME:-}" ]]; then
# XDG_CACHE_HOME=$HOME/.cache
# XDG_CONFIG_HOME=${XDG_CONFIG_HOME:-${HOME:-/home/${USER}}/.config}
# XDG_DATA_HOME=$HOME/.local/share
# XDG_DESKTOP_DIR=$HOME
# XDG_STATE_HOME=$HOME/.local/state
# XDG_TEMPLATES_DIR=$HOME
# XDG_PUBLICSHARE_DIR=$HOME
# XDG_DOWNLOAD_DIR=$HOME/Downloads
# XDG_DOCUMENTS_DIR=$HOME/Documents
# XDG_MUSIC_DIR=$HOME/Music
# XDG_PICTURES_DIR=$HOME/Pictures
# XDG_VIDEOS_DIR=$HOME/Videos
# XDG_PROJECTS_DIR=$HOME/Projects
# fi
# ${XDG_CACHE_HOME:-${HOME:-/home/${USER}}/.cache}
# ${XDG_CONFIG_HOME:-${HOME:-/home/${USER}}/.config}
# ${XDG_DATA_HOME:-${HOME:-/home/${USER}}/.local/share"}
# ${XDG_DESKTOP_DIR:-${HOME:-/home/${USER}}}
# ${XDG_STATE_HOME:-${HOME:-/home/${USER}}/.local/state}
# ${XDG_TEMPLATES_DIR:-${HOME:-/home/${USER}}
# ${XDG_PUBLICSHARE_DIR:-${HOME:-/home/${USER}}}
# ${XDG_DOWNLOAD_DIR:-${HOME:-/home/${USER}}/Downloads}
# ${XDG_DOCUMENTS_DIR:-${HOME:-/home/${USER}}/Documents}
# ${XDG_MUSIC_DIR:-${HOME:-/home/${USER}}/Music"}
# ${XDG_PICTURES_DIR:-${HOME:-/home/${USER}}/Pictures}
# ${XDG_VIDEOS_DIR:-${HOME:-/home/${USER}}/Videos}
# ${XDG_PROJECTS_DIR:-${HOME:-/home/${USER}}/Projects}

# HOME = ${HOME:-/home/${USER}}

# Telemetry opt out
export ANONYMIZED_TELEMETRY=false                  # https://cookbook.chromadb.dev/core/configuration/
export ASPIRE_CLI_TELEMETRY_OPTOUT=true            # https://aspire.dev/reference/cli/microsoft-collected-cli-telemetry/
export ASTRO_TELEMETRY_DISABLED=1                  # https://docs.astro.build/en/reference/cli-reference/#astro-telemetry
export AWS_BLOCKS_DISABLE_TELEMETRY=1              # https://docs.aws.amazon.com/blocks/latest/devguide/telemetry.html
export AZURE_CORE_COLLECT_TELEMETRY=0              # https://learn.microsoft.com/en-us/cli/azure/azure-cli-configuration
export BENTOML_DO_NOT_TRACK=1                      # https://docs.bentoml.org/en/latest/reference/bentoml/cli.html
export BETTER_AUTH_TELEMETRY=0                     # https://www.better-auth.com/docs/reference/telemetry
export BTS_TELEMETRY_DISABLED=1                    # https://github.com/AmanVarshney01/create-better-t-stack/blob/main/apps/cli/src/utils/telemetry.ts
export CDK_DISABLE_CLI_TELEMETRY=true              # https://docs.aws.amazon.com/cdk/v2/guide/cli-telemetry.html
export CHECKPOINT_DISABLE=1                        # https://github.com/hashicorp/go-checkpoint, https://developer.hashicorp.com/terraform/cdktf/telemetry, https://github.com/prisma/prisma/blob/7.8.0/packages/cli/src/utils/checkpoint.ts
export CLOUDSDK_CORE_DISABLE_USAGE_REPORTING=true  # https://cloud.google.com/sdk/docs/usage-statistics
export CREWAI_DISABLE_TELEMETRY=true               # https://docs.crewai.com/v1.15.27/en/telemetry
export CUBEJS_TELEMETRY=false                      # https://cube.dev/docs/product/configuration/reference/environment-variables
export DBT_ENGINE_SEND_ANONYMOUS_USAGE_STATS=false # https://docs.getdbt.com/reference/global-configs/usage-stats
export DBT_SEND_ANONYMOUS_USAGE_STATS=false        # https://github.com/dbt-labs/dbt-core/blob/1.10.latest/core/dbt/cli/params.py
export DISABLE_TELEMETRY=1                         # https://code.claude.com/docs/en/env-vars
export DO_NOT_TRACK=true                           # https://docs.github.com/en/github-cli/github-cli/github-cli-telemetry#how-to-opt-out
export DOTNET_CLI_TELEMETRY_OPTOUT=1               # https://learn.microsoft.com/dotnet/core/tools/telemetry
export DVC_NO_ANALYTICS=1                          # https://doc.dvc.org/user-guide/analytics
export EXPO_NO_TELEMETRY=1                         # https://docs.expo.dev/more/expo-cli/#telemetry
export FASTLANE_OPT_OUT_USAGE=1                    # https://docs.fastlane.tools/#metrics
export GATSBY_TELEMETRY_DISABLED=1                 # https://www.gatsbyjs.com/docs/telemetry/
export GEMINI_TELEMETRY_ENABLED=false              # https://geminicli.com/docs/cli/telemetry/
export GH_TELEMETRY=false                          # https://docs.github.com/en/github-cli/github-cli/github-cli-telemetry#how-to-opt-out
export GRADIO_ANALYTICS_ENABLED=False              # https://gradio.app/4.44.1/guides/sharing-your-app
export HASURA_GRAPHQL_ENABLE_TELEMETRY=false       # https://hasura.io/docs/2.0/policies/telemetry/
export HF_HUB_DISABLE_TELEMETRY=1                  # https://huggingface.co/docs/huggingface_hub/package_reference/environment_variables
export HOMEBREW_NO_ANALYTICS=1                     # https://docs.brew.sh/Analytics
export HOOKDECK_CLI_TELEMETRY_DISABLED=1           # https://github.com/hookdeck/hookdeck-cli#telemetry
export KEDRO_DISABLE_TELEMETRY=1                   # https://docs.kedro.org/en/stable/about/telemetry/
export MEDUSA_DISABLE_TELEMETRY=true               # https://docs.medusajs.com/learn/resources/usage
export MEDUSA_FF_ANALYTICS=false                   # https://docs.medusajs.com/learn/resources/usage
export MEILI_NO_ANALYTICS=true                     # https://www.meilisearch.com/docs/resources/help/telemetry
export MELTANO_SEND_ANONYMOUS_USAGE_STATS=false    # https://docs.meltano.com/reference/settings
export N8N_DIAGNOSTICS_ENABLED=false               # https://docs.n8n.io/hosting/configuration/environment-variables/deployment/
export NEXT_TELEMETRY_DISABLED=1                   # https://nextjs.org/telemetry
export NG_CLI_ANALYTICS=false                      # https://angular.dev/cli/analytics
export NUXT_TELEMETRY_DISABLED=1                   # https://github.com/nuxt/telemetry
export POSTHOG_WIZARD_NO_TELEMETRY=1               # https://github.com/PostHog/wizard/blob/main/README.md
export PREFECT_SERVER_ANALYTICS_ENABLED=false      # https://reference.prefect.io/prefect/server/services/telemetry/
export PRISMA_DISABLE_TELEMETRY=1                  # https://www.prisma.io/docs/cli/environment-variables
export PROMPTFOO_DISABLE_TELEMETRY=1               # https://www.promptfoo.dev/docs/configuration/telemetry/
export RAILWAY_NO_TELEMETRY=1                      # https://docs.railway.com/cli/telemetry
export RASA_TELEMETRY_ENABLED=false                # https://legacy-docs-oss.rasa.com/docs/rasa/telemetry/telemetry/
export RAY_USAGE_STATS_ENABLED=0                   # https://docs.ray.io/en/latest/cluster/usage-stats.html
export REDGATE_DISABLE_TELEMETRY=true              # https://documentation.red-gate.com/fd/redgate-disable-telemetry-environment-variable-277579301.html
export REDWOOD_DISABLE_TELEMETRY=1                 # https://telemetry.redwoodjs.com/
export SAM_CLI_TELEMETRY=0                         # https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-telemetry.html
export SCARF_NO_ANALYTICS=true                     # https://docs.scarf.sh/custom-telemetry/
export SF_DISABLE_TELEMETRY=true                   # https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_dev_cli_telemetry.htm
export SLS_TELEMETRY_DISABLED=1                    # https://www.serverless.com/framework/docs/telemetry/
export SQLMESH__DISABLE_ANONYMIZED_ANALYTICS=1     # https://sqlmesh.readthedocs.io/en/stable/reference/configuration/
export SST_TELEMETRY_DISABLED=1                    # https://sst.dev/docs/reference/cli/
export STORYBOOK_DISABLE_TELEMETRY=1               # https://storybook.js.org/docs/configure/telemetry
export STRAPI_TELEMETRY_DISABLED=true              # https://docs.strapi.io/cms/configurations/environment
export STREAMLIT_BROWSER_GATHER_USAGE_STATS=false  # https://docs.streamlit.io/develop/api-reference/configuration/config.toml
export STRIPE_CLI_TELEMETRY_OPTOUT=1               # https://docs.stripe.com/cli/telemetry
export SUPABASE_TELEMETRY_DISABLED=1               # https://supabase.com/docs/guides/local-development/cli/getting-started#telemetry
export TELEMETRY=false                             # https://docs.directus.io/self-hosted/config-options
export TILT_DISABLE_ANALYTICS=true                 # https://docs.tilt.dev/telemetry_faq.html
export TURBO_TELEMETRY_DISABLED=1                  # https://turborepo.dev/docs/telemetry
export VERCEL_TELEMETRY_DISABLED=1                 # https://vercel.com/docs/cli/about-telemetry
export VLLM_NO_USAGE_STATS=1                       # https://docs.vllm.ai/en/stable/configuration/env_vars/
export WRANGLER_SEND_METRICS=false                 # https://developers.cloudflare.com/workers/wrangler/system-environment-variables/
export YARN_ENABLE_TELEMETRY=0                     # https://yarnpkg.com/configuration/yarnrc#enableTelemetry
