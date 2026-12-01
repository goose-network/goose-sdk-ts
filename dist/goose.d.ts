import type { components } from "./schema.js";
import { GooseClient } from "./client.js";
import type { ChainSpec, Engine, ExitCheck, Inbound, OutboundSpec, Pool, ProviderStatus, ProviderSpec, RequestMetric, StickyView } from "./types.js";
type EngineConfig = components["schemas"]["config.Engine"];
/** Typed client for the goose admin API. */
export declare class Goose {
    readonly client: GooseClient;
    constructor(baseUrlOrClient: string | GooseClient, token?: string);
    /** Get the engine-level configuration. */
    getEngine(): Promise<Engine>;
    /** Replace the engine-level configuration. */
    setEngine(engine: EngineConfig): Promise<Engine>;
    /** List all inbound listeners. */
    listInbounds(): Promise<Inbound[]>;
    /** Get one inbound by id. */
    getInbound(id: string): Promise<Inbound>;
    /** Create or replace an inbound (collection form; the body carries the id). */
    createInbound(inbound: Inbound): Promise<Inbound>;
    /** Create or replace an inbound at an explicit path id. */
    putInbound(id: string, inbound: Partial<Inbound>): Promise<Inbound>;
    /**
     * Delete an inbound. Returns false when the id did not exist (404).
     */
    deleteInbound(id: string): Promise<boolean>;
    /**
     * View an inbound's sticky-session bindings: the durable per-user proxy
     * assignments plus the users whose requests fail closed because no
     * outbound is assigned. Throws GooseApiError with status 404 when the
     * inbound is unknown or carries no session spec, or 503 when the engine
     * has no sticky-session support.
     */
    getStickySessions(id: string): Promise<StickyView>;
    /**
     * Release one scope's sticky binding; the engine re-runs distribution
     * best-effort, landing the scope on a different free pool member when
     * one exists (under exclusive distribution it never steals another
     * user's member). `user` names the username — it rides a query parameter
     * because usernames may contain "/"; omit it (or pass "") for the no-auth
     * scope of a userless inbound. Returns false (404) when the inbound is
     * unknown, carries no session spec, or the scope holds no binding.
     */
    releaseStickySession(id: string, user?: string): Promise<boolean>;
    /** List all outbound specs. */
    listOutbounds(): Promise<OutboundSpec[]>;
    /** Get one outbound by id. */
    getOutbound(id: string): Promise<OutboundSpec>;
    /** Create or replace an outbound (collection form). */
    createOutbound(outbound: OutboundSpec): Promise<OutboundSpec>;
    /** Create or replace an outbound at an explicit path id. */
    putOutbound(id: string, outbound: Partial<OutboundSpec>): Promise<OutboundSpec>;
    /** Delete an outbound. Returns false when the id did not exist (404). */
    deleteOutbound(id: string): Promise<boolean>;
    /** List all pools. */
    listPools(): Promise<Pool[]>;
    /** Get one pool by id. */
    getPool(id: string): Promise<Pool>;
    /** Create or replace a pool (collection form). */
    createPool(pool: Pool): Promise<Pool>;
    /** Create or replace a pool at an explicit path id. */
    putPool(id: string, pool: Partial<Pool>): Promise<Pool>;
    /** Delete a pool. Returns false when the id did not exist (404). */
    deletePool(id: string): Promise<boolean>;
    /** List all chains. */
    listChains(): Promise<ChainSpec[]>;
    /** Get one chain by id. */
    getChain(id: string): Promise<ChainSpec>;
    /** Create or replace a chain (collection form). */
    createChain(chain: ChainSpec): Promise<ChainSpec>;
    /** Create or replace a chain at an explicit path id. */
    putChain(id: string, chain: Partial<ChainSpec>): Promise<ChainSpec>;
    /** Delete a chain. Returns false when the id did not exist (404). */
    deleteChain(id: string): Promise<boolean>;
    /**
     * List all dynamic outbound providers. Each provider owns a managed pool
     * that its outbounds are merged into.
     */
    listProviders(): Promise<ProviderSpec[]>;
    /** Get one provider spec by id. */
    getProvider(id: string): Promise<ProviderSpec>;
    /** Create or replace a provider (collection form; the body carries the id). */
    createProvider(provider: ProviderSpec): Promise<ProviderSpec>;
    /** Create or replace a provider at an explicit path id. */
    putProvider(id: string, provider: Partial<ProviderSpec>): Promise<ProviderSpec>;
    /** Delete a provider. Returns false when the id did not exist (404). */
    deleteProvider(id: string): Promise<boolean>;
    /**
     * List recent outbound metrics, newest first: one row per measured path —
     * single-hop requests, chain requests, and local reachability probes
     * (chain `["local", <outbound>]`, recorded when engine probes are
     * enabled).
     *
     * @param n how many records to return; the engine defaults to 100 and
     *        caps at 10000.
     */
    listMetrics(n?: number): Promise<RequestMetric[]>;
    /** List recent exit-IP check results, newest first. */
    listExitChecks(opts?: {
        n?: number;
        outboundID?: string;
    }): Promise<ExitCheck[]>;
    /** Start one exit-IP check round now (background). */
    runExitChecks(): Promise<void>;
    /**
     * List the live provider observability view: lifecycle state and poll
     * results for every dynamic outbound provider the engine tracks, plus
     * each plugin's own self-reported status when it implements the
     * StatusReporter contract.
     */
    listProviderStatus(): Promise<ProviderStatus[]>;
}
export {};
//# sourceMappingURL=goose.d.ts.map