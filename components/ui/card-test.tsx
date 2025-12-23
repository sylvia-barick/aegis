import { Card } from "@/components/ui/card"

export function CardTest() {
  return (
    <div className="p-8 space-y-8 bg-white min-h-screen">
      <h2 className="text-4xl font-black uppercase text-center">NEUBRUTALISM CARD TEST</h2>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card title="DEFAULT CARD" description="This is a default neubrutalism card">
          <p className="font-bold text-black">Bold yellow design!</p>
        </Card>
        
        <Card variant="dots" title="DOTS CARD" description="This is a dots neubrutalism card">
          <p className="font-bold text-black">Pink power!</p>
        </Card>
        
        <Card variant="gradient" title="GRADIENT CARD" description="This is a gradient neubrutalism card">
          <p className="font-bold text-black">Purple magic!</p>
        </Card>
        
        <Card variant="plus" title="PLUS CARD" description="This is a plus neubrutalism card">
          <p className="font-bold text-black">Green energy!</p>
        </Card>
        
        <Card variant="neubrutalism" title="NEUBRUTALISM CARD" description="This is the main neubrutalism card">
          <p className="font-bold text-black">Orange blast!</p>
        </Card>
        
        <Card variant="inner" title="INNER CARD" description="This is an inner neubrutalism card">
          <p className="font-bold text-black">Cyan wave!</p>
        </Card>
      </div>
    </div>
  )
}