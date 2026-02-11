import homemsofa from '../../assets/homemsofa.jpg';
import Busca from '../busca/Busca';

function Home() {
    return (
        <>
            <figure className="relative h-full w-full">
                <div className="h-full w-full object-cover object-center opacity-90 brightness-90 contrast-75 saturate-150">
                    <figcaption className="relative top-0">
                        <div className="absolute inset-0 top-0 text-amber-50 m-4">
                            <div className="font-bold text-8xl ps-8">QUERO ASSISTIR ALGO</div>
                            <div className="font-extralight text-6xl ps-8">mas estou</div>
                            <div className="m-8">
                                <div className="font-normal italic text-4xl ps-8">indeciso</div>
                                <div className="font-normal italic text-5xl ps-8">confuso</div>
                                <div className="font-normal italic text-6xl ps-8">vacilante</div>
                            </div>
                            <div className="font-extralight text-3xl pt-4 ps-10">o que vou assistir hoje?</div>
                        </div>
                        <img
                            src={homemsofa}
                            alt="homem sentado no canto de um sofá com semblante pensativo"
                        />
                    </figcaption>
                </div>
            </figure>

            <div className="bg-black">
                <Busca />
            </div>
        </>
    );
}

export default Home;
