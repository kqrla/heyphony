# architecture rules

- keep the public site as explanatory content without initializing provider clients or backend services; documented integrations are not live connections.
- use dedicated tanstack content routes and the shared ruled-document elements; each page owns its metadata while the shell owns navigation. CellGrid supports optional accessible card actions and explicit muted states; agent examples live in dedicated dialog components and remain explanatory, not live integrations.
- Keep coverage cards in a single section renderer driven by grouped content so implementation states remain consistent across surfaces.
- keep the branch map, roadmap, coverage, and execution notes in grouped footer navigation; the header stays focused on core product reading.
- Keep capability detail routes as siblings of the index leaf, with a shared overview component for the existing URL; this preserves independent page rendering and existing navigation.
- Keep the Cloud page directly addressable without inbound site links or navigation entries; it is a standalone offerings preview, and it may link out to the external projects its offerings build on.
- Keep Pick directly addressable with no inbound site links, and Get and Compare linked only from the footer; these are secondary reading, not primary navigation.
- Store service-selection facts and setup delivery states in a browser-safe data module so coverage, selection guidance, and rule tests share one source without connecting providers.
- Prebundle the shared dialog and slot packages at dev startup alongside the template's React dependencies to avoid lazy-route discovery changing optimizer generations in an open preview.
- Render the roadmap as an unframed vertical timeline within the shared document shell so milestones can be scanned without a table.